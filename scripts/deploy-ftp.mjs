import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { Client } from "basic-ftp";

loadEnvFile(path.resolve(".env.local"));
loadEnvFile(path.resolve(".env"));

process.env.NEXT_PUBLIC_SITE_URL ??= "https://bauen.rs";

await run(process.execPath, ["node_modules/next/dist/bin/next", "build"]);

const password = process.env.FTP_PASSWORD?.trim();
if (!password) {
  if (process.env.CI) {
    console.error("FTP_PASSWORD is not set.");
    process.exit(1);
  }
  console.log("Build is in out/. FTP_PASSWORD is not set, so nothing was uploaded.");
  process.exit(0);
}

const host = process.env.FTP_HOST?.trim() || "ftpcluster.loopia.se";
const user = process.env.FTP_USER?.trim() || "bauen.rs";
const port = Number(process.env.FTP_PORT || 21);
// Loopia Autobahn serves the domain from <domain>/public_html (not account-root public_html).
const remoteDir = process.env.FTP_REMOTE_DIR?.trim() || "bauen.rs/public_html";
const outDir = path.resolve("out");

// Large galleries + FTPS can be slow; keep the socket alive for a long upload.
const client = new Client(300_000);
if (process.env.FTP_VERBOSE === "true") {
  client.ftp.verbose = true;
}

try {
  console.log(`Connecting to ${user}@${host}:${port} (FTPS)...`);
  await client.access({
    host,
    user,
    password,
    port,
    secure: true,
  });

  console.log(`Connected. Ensuring remote dir ${remoteDir}/ ...`);
  // ensureDir CDs into the path — uploadFromDir must use the current dir (no 2nd remote arg).
  await client.ensureDir(remoteDir);
  console.log(`CWD is now ${remoteDir}`);

  const before = await client.list();
  console.log(`Remote listing before cleanup (${before.length} entries):`);
  for (const e of before) {
    console.log(`  ${e.isDirectory ? "d" : "-"} ${e.name}`);
  }

  // Prefer moving large WP/backup trees out of the web root before deleting leftovers.
  await maybeMoveWpBackups(client, before);
  const afterMove = await client.list();
  await cleanAutobahnBlockers(client, afterMove);

  let files = 0;
  let bytes = 0;
  client.trackProgress((info) => {
    if (info.type === "upload" && info.bytes === 0) {
      files += 1;
      console.log(`  ↑ ${info.name}`);
    }
    bytes = info.bytesOverall;
  });

  console.log("Uploading out/ into current remote dir (can take several minutes)...");
  await client.uploadFromDir(outDir);
  client.trackProgress();

  const after = await client.list();
  console.log(`Remote listing after upload (${after.length} entries):`);
  for (const e of after) {
    console.log(`  ${e.isDirectory ? "d" : "-"} ${e.name}`);
  }

  const names = new Set(after.map((e) => e.name));
  if (!names.has("index.html")) {
    throw new Error("Upload finished but index.html is missing on remote.");
  }
  if (names.has(".htaccess") || names.has("index.php")) {
    throw new Error(
      "Autobahn blockers still present (.htaccess or index.php). Remove them and re-upload.",
    );
  }

  console.log(
    `Done: ${files} files, ${(bytes / 1024 / 1024).toFixed(1)} MB → ${user}@${host}:${remoteDir}`,
  );
} finally {
  client.close();
}

/** Autobahn returns 403 if .htaccess or .php remain in the web root. */
async function cleanAutobahnBlockers(client, listing) {
  for (const entry of listing) {
    const name = entry.name;
    const lower = name.toLowerCase();
    const isHtaccess = name === ".htaccess";
    const isPhp = lower.endsWith(".php");
    const isWp =
      lower.startsWith("wp-") ||
      lower === "wordpress" ||
      lower === "xmlrpc.php";

    if (!isHtaccess && !isPhp && !isWp) continue;

    try {
      if (entry.isDirectory) {
        console.log(`  Removing dir ${name}/ (Autobahn / WP cleanup)...`);
        await client.removeDir(name);
      } else {
        console.log(`  Removing ${name} (Autobahn / WP cleanup)...`);
        await client.remove(name);
      }
    } catch (err) {
      console.warn(`  Warning: could not remove ${name}: ${err.message}`);
    }
  }
}

/**
 * Prefer moving large WP backup trees outside the web root.
 * Failures must not block the static upload.
 */
async function maybeMoveWpBackups(client, listing) {
  const backupHints = [
    "backup",
    "backups",
    "wp-content",
    "wp-includes",
    "wp-admin",
    "wordpress",
  ];
  const toMove = listing.filter((e) => {
    const lower = e.name.toLowerCase();
    return (
      e.isDirectory &&
      backupHints.some((h) => lower === h || lower.includes("backup"))
    );
  });
  if (toMove.length === 0) return;

  try {
    // From bauen.rs/public_html → sibling bauen.rs/_old-wp-backups
    await client.ensureDir("../_old-wp-backups");
    // ensureDir CDs into _old-wp-backups; return to public_html
    await client.cd("../public_html");
  } catch (err) {
    console.warn(`  Warning: could not prepare _old-wp-backups: ${err.message}`);
    try {
      await client.cd("/bauen.rs/public_html");
    } catch {
      /* ignore */
    }
    return;
  }

  for (const entry of toMove) {
    const dest = `../_old-wp-backups/${entry.name}`;
    try {
      console.log(`  Moving ${entry.name}/ → bauen.rs/_old-wp-backups/ ...`);
      await client.rename(entry.name, dest);
    } catch (err) {
      console.warn(`  Warning: could not move ${entry.name}: ${err.message}`);
    }
  }
}

function loadEnvFile(file) {
  if (!existsSync(file)) return;
  const text = readFileSync(file, "utf8");
  for (const line of text.split("\n")) {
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
    if (process.env[key] === undefined) {
      process.env[key] = value;
    }
  }
}

function run(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: "inherit", env: process.env });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${command} ${args.join(" ")} exited with ${code}`));
    });
  });
}
