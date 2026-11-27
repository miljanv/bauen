/**
 * Backup Loopia WordPress for bauen.rs:
 * - bauen.rs/_old-wp-backups (backup.zip + SQL dumps)
 * - bauen.rs/public_html (live WP files / wp-content)
 *
 * Usage: node scripts/backup-loopia-wp.mjs [destDir]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync } from "node:fs";
import path from "node:path";
import { Client } from "basic-ftp";

loadEnvFile(path.resolve(".env.local"));
loadEnvFile(path.resolve(".env"));

const host = process.env.FTP_HOST?.trim() || "ftpcluster.loopia.se";
const user = process.env.FTP_USER?.trim();
const password = process.env.FTP_PASSWORD?.trim();
const port = Number(process.env.FTP_PORT || 21);

const stamp = new Date().toISOString().slice(0, 10);
const dest =
  process.argv[2] ||
  path.resolve(path.dirname(process.cwd()), `bauen-wordpress-backup-${stamp}`);

if (!user || !password) {
  console.error("FTP_USER and FTP_PASSWORD required in .env.local");
  process.exit(1);
}

if (existsSync(dest)) {
  console.log(`Clearing previous partial backup at ${dest}`);
  rmSync(dest, { recursive: true, force: true });
}
mkdirSync(dest, { recursive: true });

const client = new Client(300_000);
const errors = [];
let files = 0;
let bytes = 0;

client.trackProgress((info) => {
  if (info.type === "download" && info.bytes === 0) {
    files += 1;
    if (
      files % 100 === 0 ||
      /\.(zip|sql)$/i.test(info.name) ||
      info.name === "wp-config.php"
    ) {
      console.log(`  ↓ ${info.name}`);
    }
  }
  bytes = info.bytesOverall;
});

const targets = [
  { remote: ["bauen.rs", "_old-wp-backups"], local: "old-wp-backups", label: "existing ZIP/SQL backups" },
  { remote: ["bauen.rs", "public_html"], local: "public_html", label: "live WordPress public_html" },
];

try {
  console.log(`Connecting to ${user}@${host}...`);
  await reconnect();

  for (const target of targets) {
    console.log(`\n=== ${target.label} (${target.remote.join("/")}) ===`);
    const localDir = path.join(dest, target.local);
    mkdirSync(localDir, { recursive: true });
    try {
      await cdHome();
      for (const seg of target.remote) await client.cd(seg);
      console.log(`pwd: ${await client.pwd()}`);
      const items = await client.list();
      console.log(`${items.length} entries`);

      // Prefer large archives first
      items.sort((a, b) => {
        const pa = /\.(zip|sql)$/i.test(a.name) ? 0 : 1;
        const pb = /\.(zip|sql)$/i.test(b.name) ? 0 : 1;
        return pa - pb || a.name.localeCompare(b.name);
      });

      for (const item of items) {
        if (item.name === "." || item.name === "..") continue;
        // Skip nested accidental path from earlier failed moves
        if (item.name === "bauen.rs") {
          console.log(`Skipping nested ${item.name}/`);
          continue;
        }
        try {
          await cdHome();
          for (const seg of target.remote) await client.cd(seg);
          const localPath = path.join(localDir, item.name);
          if (item.isDirectory) {
            console.log(`Downloading dir ${item.name}/ ...`);
            mkdirSync(localPath, { recursive: true });
            await client.downloadToDir(localPath, item.name);
            console.log(`  ✓ ${item.name}/`);
          } else {
            console.log(`Downloading ${item.name} (${formatBytes(item.size)})...`);
            await client.downloadTo(localPath, item.name);
            console.log(`  ✓ ${item.name}`);
          }
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          console.error(`  ✗ ${item.name}: ${msg}`);
          errors.push({ target: target.local, name: item.name, error: msg });
          await reconnect();
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`Target failed: ${msg}`);
      errors.push({ target: target.local, name: "*", error: msg });
      await reconnect();
    }
  }

  const manifest = {
    createdAt: new Date().toISOString(),
    host,
    user,
    dest,
    files,
    bytes,
    errors,
    note: "old-wp-backups holds backup.zip + SQL; public_html is the live WP tree",
  };
  writeFileSync(path.join(dest, "_BACKUP_MANIFEST.json"), JSON.stringify(manifest, null, 2) + "\n");
  writeFileSync(
    path.join(dest, "README.txt"),
    [
      "WordPress backup from Loopia (bauen.rs)",
      `Created: ${manifest.createdAt}`,
      "",
      "Folders:",
      "- old-wp-backups/  → backup.zip + SQL dumps (primary restore archive)",
      "- public_html/     → live WP files including wp-content",
      "",
      "Restore tip: unpack/upload into bauen.rs/public_html; import SQL into MySQL.",
      "Keep OUT of git — contains secrets (wp-config.php).",
      errors.length
        ? `\nErrors:\n${errors.map((e) => `- [${e.target}] ${e.name}: ${e.error}`).join("\n")}`
        : "",
      "",
    ].join("\n"),
  );

  console.log(`\nDone: ${files} files, ${formatBytes(bytes)} → ${dest}`);
  if (errors.length) {
    console.log(`Completed with ${errors.length} error(s).`);
    process.exitCode = 2;
  }
} finally {
  client.trackProgress();
  client.close();
}

async function reconnect() {
  try {
    client.close();
  } catch {
    /* ignore */
  }
  await client.access({ host, user, password, port, secure: true });
}

async function cdHome() {
  await client.cd("/");
}

function formatBytes(n) {
  if (!n && n !== 0) return "?";
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

function loadEnvFile(file) {
  if (!existsSync(file)) return;
  for (const line of readFileSync(file, "utf8").split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    let value = trimmed.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (process.env[key] === undefined) process.env[key] = value;
  }
}
