#!/usr/bin/env node
/**
 * AIVPN.world — IndexNow Submission CLI
 * Supports:
 *   npm run indexnow -- --verify
 *   npm run indexnow -- --url https://aivpn.world/ranking/value/
 *   npm run indexnow -- --urls https://aivpn.world/,https://aivpn.world/compare/
 *   npm run indexnow -- --changed [--dry-run]
 *
 * Policy:
 *   - Never blindly submits all URLs on every build.
 *   - HTTP 200/202 indicates submission receipt only; it does NOT guarantee Bing indexing.
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const HOST = "aivpn.world";
const ORIGIN = `https://${HOST}`;
const DEFAULT_KEY = "7f4c9e2a8b1d5063e9a2c4f81d7b3e05";
const API_KEY = process.env.INDEXNOW_KEY || DEFAULT_KEY;
const KEY_FILE = path.join(ROOT, `${API_KEY}.txt`);
const KEY_LOCATION = `${ORIGIN}/${API_KEY}.txt`;
const ENDPOINT = "https://api.indexnow.org/indexnow";
const HISTORY_FILE = path.join(ROOT, "indexnow-history.json");
const EXCLUDED_DIRS = new Set(["dist", "node_modules", ".git", "scripts", "docs", "src"]);

function parseArgs(argv) {
  const args = { verify: false, changed: false, dryRun: false, url: null, urls: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === "--verify") args.verify = true;
    else if (a === "--changed") args.changed = true;
    else if (a === "--dry-run") args.dryRun = true;
    else if (a === "--url" && argv[i + 1]) args.url = argv[++i];
    else if (a === "--urls" && argv[i + 1]) {
      args.urls = argv[++i].split(",").map((s) => s.trim()).filter(Boolean);
    }
  }
  return args;
}

function verifyKeyFile() {
  if (!fs.existsSync(KEY_FILE)) {
    console.error(`[indexnow] FAIL: Key file not found at ${KEY_FILE}`);
    process.exit(1);
  }
  const content = fs.readFileSync(KEY_FILE, "utf8").trim();
  if (content !== API_KEY) {
    console.error(`[indexnow] FAIL: Key file content mismatch. Expected "${API_KEY}", found "${content}".`);
    process.exit(1);
  }
  console.log(`[indexnow] PASS: Local key file verified (${path.basename(KEY_FILE)} -> ${KEY_LOCATION}).`);
}

function collectHtmlHashes() {
  const map = {};
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (EXCLUDED_DIRS.has(entry.name)) continue;
        walk(path.join(dir, entry.name));
      } else if (entry.isFile() && entry.name.endsWith(".html")) {
        const abs = path.join(dir, entry.name);
        const relPath = path.relative(ROOT, abs).replace(/\\/g, "/");
        if (relPath === "404.html") continue;
        const html = fs.readFileSync(abs, "utf8");
        if (/<meta\s+name=["']robots["']\s+content=["'][^"']*noindex/i.test(html)) continue;
        const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
        const url = canonMatch ? canonMatch[1] : `${ORIGIN}/${relPath.replace(/index\.html$/, "")}`;
        const hash = crypto.createHash("sha256").update(html).digest("hex");
        map[url] = hash;
      }
    }
  }
  walk(ROOT);
  return map;
}

function findChangedUrls() {
  const current = collectHtmlHashes();
  let previous = {};
  if (fs.existsSync(HISTORY_FILE)) {
    try {
      previous = JSON.parse(fs.readFileSync(HISTORY_FILE, "utf8"));
    } catch {
      previous = {};
    }
  }
  const changed = Object.keys(current).filter((u) => previous[u] !== current[u]);
  return { changed, current };
}

async function submitWithRetry(urlList, maxRetries = 3) {
  const payload = {
    host: HOST,
    key: API_KEY,
    keyLocation: KEY_LOCATION,
    urlList
  };

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(payload)
      });
      const text = await res.text();
      console.log(`[indexnow] Attempt ${attempt}/${maxRetries} -> HTTP ${res.status} ${res.statusText}`);
      if (text) console.log(`[indexnow] Response body: ${text}`);

      if (res.status === 200 || res.status === 202) {
        console.log(
          `[indexnow] Submitted ${urlList.length} URL(s). Note: HTTP ${res.status} confirms receipt only and does NOT guarantee Bing indexing.`
        );
        return true;
      }
      if (res.status >= 400 && res.status < 500 && res.status !== 429) {
        console.error("[indexnow] Client error received; aborting retries.");
        return false;
      }
    } catch (err) {
      console.error(`[indexnow] Attempt ${attempt}/${maxRetries} network error: ${err.message}`);
    }
    if (attempt < maxRetries) {
      const delayMs = attempt * 1500;
      console.log(`[indexnow] Waiting ${delayMs}ms before retry...`);
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }
  return false;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  verifyKeyFile();

  if (args.verify) return;

  let targets = [];
  let hashSnapshot = null;

  if (args.url) {
    targets = [args.url];
  } else if (args.urls.length) {
    targets = args.urls;
  } else if (args.changed) {
    const res = findChangedUrls();
    targets = res.changed;
    hashSnapshot = res.current;
  } else {
    console.log("Usage:");
    console.log("  npm run indexnow -- --verify");
    console.log("  npm run indexnow -- --url https://aivpn.world/ranking/value/");
    console.log("  npm run indexnow -- --urls https://aivpn.world/,https://aivpn.world/compare/");
    console.log("  npm run indexnow -- --changed [--dry-run]");
    return;
  }

  targets = targets.filter((u) => u.startsWith(`${ORIGIN}/`));
  if (!targets.length) {
    console.log("[indexnow] No eligible new/updated URLs to submit.");
    return;
  }

  if (args.dryRun) {
    console.log(`[indexnow] DRY RUN — would submit ${targets.length} URL(s) to ${ENDPOINT}:`);
    targets.slice(0, 15).forEach((u) => console.log(`  - ${u}`));
    if (targets.length > 15) console.log(`  ... and ${targets.length - 15} more`);
    return;
  }

  const ok = await submitWithRetry(targets);
  if (ok && hashSnapshot) {
    fs.writeFileSync(HISTORY_FILE, JSON.stringify(hashSnapshot, null, 2), "utf8");
    console.log("[indexnow] Updated local submission hash snapshot.");
  }
  if (!ok) process.exit(1);
}

main();
