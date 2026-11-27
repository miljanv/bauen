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
const remoteDir = process.env.FTP_REMOTE_DIR?.trim() || "public_html";

const client = new Client(30_000);
if (process.env.FTP_VERBOSE === "true") {
  client.ftp.verbose = true;
}

try {
  await client.access({
    host,
    user,
    password,
    port,
    secure: true,
  });
  await client.ensureDir(remoteDir);
  await client.uploadFromDir(path.resolve("out"));
  console.log(`Uploaded out/ to ${user}@${host}:${remoteDir}`);
} finally {
  client.close();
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
