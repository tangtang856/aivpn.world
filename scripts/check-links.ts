// @ts-check
/**
 * AIVPN.world — Relative Path & Internal Link Integrity Checker (scripts/check-links.ts)
 * Checks:
 *  1. Strictly NO leading "/" root-absolute paths in href/src (ensures file:// & HTTPS compatibility)
 *  2. All internal HTML links, CSS, JS, images, and XML links resolve to existing files
 *  3. Detects orphan HTML pages with zero incoming internal links
 */
import fs from "node:fs";
import path from "node:path";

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
/** @type {Map<string, number>} */
const incoming = new Map();
for (const f of files) {
  incoming.set(path.resolve(f), 0);
}

let checkedLinks = 0;

for (const file of files) {
  const relFile = path.relative(TARGET_DIR, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  const dir = path.dirname(file);

  // Inspect <a href>, <link rel="stylesheet|icon" href>, <script src>, <img src>
  const attrRegex = /<(a|link|script|img)\b[^>]*?\b(href|src)=["']([^"']+)["'][^>]*>/gi;
  let m;
  while ((m = attrRegex.exec(html)) !== null) {
    const tag = m[1].toLowerCase();
    const rawUrl = m[3].trim();

    // Skip canonical link (canonical must be absolute https://aivpn.world/...)
    if (tag === "link" && /rel=["']canonical["']/i.test(m[0])) continue;
    // Skip external links, mailto, tel, hash-only, javascript
    if (/^(https?:|mailto:|tel:|#|javascript:|data:)/i.test(rawUrl)) continue;

    checkedLinks++;

    // Enforce STRICT relative path rule (no leading "/")
    if (rawUrl.startsWith("/")) {
      errors.push(`[FORBIDDEN ROOT-ABSOLUTE PATH] ${relFile} -> ${rawUrl}`);
      continue;
    }

    const cleanTarget = rawUrl.split("#")[0].split("?")[0];
    if (!cleanTarget) continue;

    const resolved = path.resolve(dir, cleanTarget);
    if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
      errors.push(`[BROKEN LINK / DIR LINK] ${relFile} -> ${rawUrl}`);
      continue;
    }

    if (tag === "a" && incoming.has(resolved) && resolved !== path.resolve(file)) {
      incoming.set(resolved, (incoming.get(resolved) || 0) + 1);
    }
  }
}

// Check for orphan pages (excluding index.html and 404.html)
for (const [absPath, count] of incoming.entries()) {
  const relPath = path.relative(TARGET_DIR, absPath).replace(/\\/g, "/");
  if (relPath === "index.html" || relPath === "404.html") continue;
  if (count === 0) {
    errors.push(`[ORPHAN PAGE] ${relPath} has 0 incoming internal links`);
  }
}

console.log(`[check-links] Checked ${checkedLinks} internal relative resource & page links across ${files.length} HTML files.`);
if (errors.length) {
  console.error(`[check-links] FAIL (${errors.length} issue(s)):`);
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log("[check-links] PASS: 0 broken links, 0 root-absolute paths, 0 orphan pages.");
