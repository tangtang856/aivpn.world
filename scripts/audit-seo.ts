// @ts-check
/**
 * AIVPN.world — Automated Bing Technical SEO Auditor (scripts/audit-seo.ts)
 * Checks: Title, Duplicate Title, Description, Single H1, Canonical, Robots,
 *         OG/Twitter Cards, JSON-LD Schema, Sitemap, and robots.txt.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const TARGET_DIR = fs.existsSync(path.join(ROOT, "dist")) ? path.join(ROOT, "dist") : ROOT;
const DOMAIN = "https://aivpn.world";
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
const titleMap = new Map();
/** @type {Map<string, string>} */
const descMap = new Map();
let schemaCount = 0;

for (const file of files) {
  const relPath = path.relative(TARGET_DIR, file).replace(/\\/g, "/");
  const html = fs.readFileSync(file, "utf8");
  const is404 = relPath === "404.html";

  // Title
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  if (!titleMatch || !titleMatch[1].trim()) {
    errors.push(`[MISSING TITLE] ${relPath}`);
  } else {
    const t = titleMatch[1].trim();
    if (titleMap.has(t)) {
      errors.push(`[DUPLICATE TITLE] "${t}" in ${relPath} and ${titleMap.get(t)}`);
    } else {
      titleMap.set(t, relPath);
    }
  }

  // Meta description
  const descMatch = html.match(/<meta\s+name=["']description["']\s+content=["']([^"']+)["']/i);
  if (!descMatch || !descMatch[1].trim()) {
    errors.push(`[MISSING DESCRIPTION] ${relPath}`);
  } else {
    const d = descMatch[1].trim();
    if (descMap.has(d)) {
      errors.push(`[DUPLICATE DESCRIPTION] in ${relPath} and ${descMap.get(d)}`);
    } else {
      descMap.set(d, relPath);
    }
  }

  // Unique H1
  const h1Matches = html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || [];
  if (h1Matches.length !== 1) {
    errors.push(`[H1 COUNT=${h1Matches.length}] ${relPath}`);
  }

  // Canonical
  const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
  if (!canonMatch) {
    errors.push(`[MISSING CANONICAL] ${relPath}`);
  } else {
    const c = canonMatch[1];
    if (!c.startsWith(`${DOMAIN}/`) || /localhost|127\.0\.0\.1|pages\.dev/i.test(c)) {
      errors.push(`[INVALID CANONICAL] ${relPath} -> ${c}`);
    }
  }

  // Robots meta
  const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
  if (!robotsMatch) {
    errors.push(`[MISSING ROBOTS] ${relPath}`);
  } else {
    const r = robotsMatch[1].toLowerCase();
    if (is404 && !r.includes("noindex")) {
      errors.push(`[INVALID 404 ROBOTS] ${relPath} -> ${r}`);
    }
    if (!is404 && r.includes("noindex")) {
      errors.push(`[UNEXPECTED NOINDEX] ${relPath} -> ${r}`);
    }
  }

  // Open Graph & Twitter Card
  if (!/<meta\s+property=["']og:title["']/i.test(html) || !/<meta\s+name=["']twitter:card["']/i.test(html)) {
    errors.push(`[MISSING OG/TWITTER] ${relPath}`);
  }

  // Brand TDK Keywords check (required on all airport/ and review/ pages)
  if (/^(airport|review)\//.test(relPath)) {
    const kwMatch = html.match(/<meta\s+name=["']keywords["']\s+content=["']([^"']+)["']/i);
    if (!kwMatch || !kwMatch[1].trim()) {
      errors.push(`[MISSING TDK KEYWORDS] ${relPath}`);
    }
  }

  // JSON-LD Schema validation
  const ldRegex = /<script\s+type=["']application\/ld\+json["']>([\s\S]*?)<\/script>/gi;
  let m;
  let pageSchemas = 0;
  while ((m = ldRegex.exec(html)) !== null) {
    pageSchemas++;
    schemaCount++;
    try {
      const parsed = JSON.parse(m[1]);
      if (!parsed["@context"] || !parsed["@type"]) {
        errors.push(`[INCOMPLETE SCHEMA] ${relPath}`);
      }
    } catch (err) {
      errors.push(`[INVALID JSON-LD] ${relPath}: ${err.message}`);
    }
  }
  if (pageSchemas === 0) {
    errors.push(`[MISSING SCHEMA] ${relPath}`);
  }
}

// Check robots.txt
const robotsPath = path.join(TARGET_DIR, "robots.txt");
if (!fs.existsSync(robotsPath)) {
  errors.push("[MISSING robots.txt]");
} else {
  const robotsTxt = fs.readFileSync(robotsPath, "utf8");
  if (!robotsTxt.includes(`Sitemap: ${DOMAIN}/sitemap-index.xml`)) {
    errors.push("[ROBOTS.TXT MISSING SITEMAP DECLARATION]");
  }
  if (/Disallow:\s*\/(css|js|img)/i.test(robotsTxt)) {
    errors.push("[ROBOTS.TXT BLOCKS ASSETS]");
  }
}

// Check sitemap-index.xml & sitemap-0.xml
const smIndexPath = path.join(TARGET_DIR, "sitemap-index.xml");
const sm0Path = path.join(TARGET_DIR, "sitemap-0.xml");
let sitemapUrls = 0;
if (!fs.existsSync(smIndexPath) || !fs.existsSync(sm0Path)) {
  errors.push("[MISSING SITEMAP FILES]");
} else {
  const sm0 = fs.readFileSync(sm0Path, "utf8");
  const locs = [...sm0.matchAll(/<loc>([^<]+)<\/loc>/g)].map((x) => x[1]);
  sitemapUrls = locs.length;
  const locSet = new Set();
  for (const u of locs) {
    if (!u.startsWith(`${DOMAIN}/`)) errors.push(`[BAD SITEMAP URL] ${u}`);
    if (u.includes("404")) errors.push(`[404 IN SITEMAP] ${u}`);
    if (locSet.has(u)) errors.push(`[DUPLICATE SITEMAP URL] ${u}`);
    locSet.add(u);
  }
  const expectedCount = files.filter((f) => path.relative(TARGET_DIR, f).replace(/\\/g, "/") !== "404.html").length;
  if (sitemapUrls !== expectedCount) {
    errors.push(`[SITEMAP COUNT MISMATCH] sitemap=${sitemapUrls}, indexableHtml=${expectedCount}`);
  }
}

console.log(`[audit-seo] Audited ${files.length} HTML pages in ${path.relative(ROOT, TARGET_DIR) || "."}`);
console.log(`[audit-seo] Unique titles: ${titleMap.size} | JSON-LD blocks: ${schemaCount} | Sitemap URLs: ${sitemapUrls}`);
if (errors.length) {
  console.error(`[audit-seo] FAIL (${errors.length} issue(s)):`);
  errors.forEach((e) => console.error("  - " + e));
  process.exit(1);
}
console.log("[audit-seo] PASS: All Bing technical SEO checks succeeded.");
