// @ts-check
/**
 * AIVPN.world — Content Quality & Factual Integrity Validator (scripts/validate-content.ts)
 * Checks:
 *  - Blank / thin pages
 *  - Unreplaced template placeholders ({{...}}, Lorem ipsum, TODO)
 *  - Duplicate main content across pages
 *  - Fabricated speedtest claims (Mbps/ms fake tests)
 *  - Airport database consistency between src/data/airports.ts and js/site-data.js
 */
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const ROOT = process.cwd();
const TARGET_DIR = fs.existsSync(path.join(ROOT, "dist")) ? path.join(ROOT, "dist") : ROOT;
const EXCLUDED_DIRS = new Set(["dist", "node_modules", ".git", "scripts", "docs", "src"]);

/** @param {string} dir @param {string[]} acc */
function walkHtml(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (EXCLUDED_DIRS.has(entry.name)) continue;
      walkHtml(path.join(dir, entry.name), acc);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      acc.push(path.join(dir, entry.name));
    }
  }
  return acc;
}

const files = walkHtml(TARGET_DIR).sort();
/** @type {string[]} */
const errors = [];
/** @type {Map<string, string>} */
const bodyHashes = new Map();

for (const file of files) {
  const relPath = path.relative(TARGET_DIR, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  const is404 = relPath === "404.html";

  // Unreplaced template variables or placeholder strings
  if (/\{\{[^}]+\}\}|lorem ipsum|TODO:|FIXME:/i.test(html)) {
    errors.push(`[UNREPLACED PLACEHOLDER] ${relPath}`);
  }

  // Extract <main> text
  const mainMatch = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (!mainMatch) {
    errors.push(`[MISSING <main>] ${relPath}`);
    continue;
  }
  const plain = mainMatch[1]
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?<\/style>/gi, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const minChars = is404 ? 40 : 220;
  if (plain.length < minChars) {
    errors.push(`[THIN/BLANK PAGE] ${relPath} (${plain.length} chars < ${minChars})`);
  }

  // Duplicate body check
  const hash = crypto.createHash("sha256").update(plain).digest("hex");
  if (bodyHashes.has(hash)) {
    errors.push(`[DUPLICATE CONTENT] ${relPath} matches ${bodyHashes.get(hash)}`);
  } else {
    bodyHashes.set(hash, relPath);
  }

  // Check for fabricated speed claims (e.g. "实测速度 500Mbps" or "实测延迟 20ms")
  if (/实测(速度|带宽|延迟|跑满)\s*\d+\s*(mbps|ms|m\/s)/i.test(plain)) {
    errors.push(`[POSSIBLE FABRICATED SPEEDTEST] ${relPath}`);
  }
}

// Verify airport DB consistency
const tsDb = fs.readFileSync(path.join(ROOT, "src/data/airports.ts"), "utf8");
const jsDb = fs.readFileSync(path.join(ROOT, "js/site-data.js"), "utf8");
const tsSlugs = [...tsDb.matchAll(/"?slug"?:\s*"([^"]+)"/g)].map((m) => m[1]).sort();
const jsSlugs = [...jsDb.matchAll(/"?slug"?:\s*"([^"]+)"/g)].map((m) => m[1]).sort();

if (tsSlugs.length === 0 || JSON.stringify(tsSlugs) !== JSON.stringify(jsSlugs)) {
  errors.push(`[DB SYNC MISMATCH] airports.ts=${tsSlugs.join(",")} vs site-data.js=${jsSlugs.join(",")}`);
}

console.log(`[validate-content] Validated ${files.length} HTML pages and ${tsSlugs.length} database records.`);
if (errors.length) {
  console.error(`[validate-content] FAIL (${errors.length} issue(s)):`);
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log("[validate-content] PASS: 0 blank pages, 0 placeholders, 0 duplicates, DB synchronized.");
