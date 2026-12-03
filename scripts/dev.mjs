import { spawn, spawnSync } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const rootDir = fileURLToPath(new URL("../", import.meta.url));
const backendBuild = spawnSync(
  process.execPath,
  [join(rootDir, "node_modules/typescript/bin/tsc"), "-p", "backend/tsconfig.json"],
  { cwd: rootDir, stdio: "inherit" },
);

if (backendBuild.error) throw backendBuild.error;
if (backendBuild.status !== 0) process.exit(backendBuild.status ?? 1);

const backendEnv = { ...process.env };
if (!existsSync(join(rootDir, ".env"))) {
  backendEnv.DATABASE_URL ??= "file:./dev.db";
  backendEnv.FRONTEND_ORIGINS ??= "http://localhost:3000,http://localhost:3001";
  backendEnv.JWT_SECRET ??= randomBytes(48).toString("base64");
}

const api = spawn(
  process.execPath,
  [join(rootDir, "backend/dist/main.js")],
  { cwd: rootDir, env: backendEnv, stdio: "inherit" },
);
const frontend = spawn(
  process.execPath,
  [join(rootDir, "node_modules/next/dist/bin/next"), "dev", ...process.argv.slice(2)],
  { cwd: rootDir, stdio: "inherit" },
);

let stopping = false;
function stop(exitCode) {
  if (stopping) return;
  stopping = true;
  process.exitCode = exitCode;
  api.kill();
  frontend.kill();
}

for (const child of [api, frontend]) {
  child.once("error", (error) => {
    console.error("Could not start the development server:", error);
    stop(1);
  });
  child.once("exit", (code, signal) => {
    if (!stopping) stop(code ?? (signal ? 1 : 0));
  });
}

process.once("SIGINT", () => stop(130));
process.once("SIGTERM", () => stop(143));
