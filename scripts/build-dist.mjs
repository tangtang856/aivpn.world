#!/usr/bin/env node
/**
 * AIVPN.world — Production Static Build Script (Zero external dependencies)
 * 1. Scans all pure static HTML pages in repo root
 * 2. Generates clean sitemap-0.xml and sitemap-index.xml (excluding noindex & 404)
 * 3. Copies the static website cleanly into ./dist for Cloudflare Pages deployment
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const DOMAIN = "https://aivpn.world";
const EXCLUDED_DIRS = new Set(["dist", "node_modules", ".git", "scripts", "docs", "src"]);

function walkHtml(dir, results = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (EXCLUDED_DIRS.has(entry.name)) continue;
      walkHtml(path.join(dir, entry.name), results);
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      results.push(path.join(dir, entry.name));
    }
  }
  return results;
}

function toCanonical(absFile) {
  const relPath = path.relative(ROOT, absFile).replace(/\\/g, "/");
  if (relPath === "index.html") return `${DOMAIN}/`;
  if (relPath.endsWith("/index.html")) {
    return `${DOMAIN}/${relPath.slice(0, -"index.html".length)}`;
  }
  return `${DOMAIN}/${relPath}`;
}

function generateSitemaps() {
  const htmlFiles = walkHtml(ROOT).sort();
  const entries = [];
  const seen = new Set();

  for (const file of htmlFiles) {
    const relPath = path.relative(ROOT, file).replace(/\\/g, "/");
    if (relPath === "404.html" || relPath.startsWith("404/")) continue;

    const html = fs.readFileSync(file, "utf8");
    const robotsMatch = html.match(/<meta\s+name=["']robots["']\s+content=["']([^"']+)["']/i);
    if (robotsMatch && /noindex/i.test(robotsMatch[1])) continue;

    const canonMatch = html.match(/<link\s+rel=["']canonical["']\s+href=["']([^"']+)["']/i);
    const url = canonMatch ? canonMatch[1] : toCanonical(file);
    if (!url.startsWith(DOMAIN) || seen.has(url)) continue;
    seen.add(url);

    const modMatch = html.match(/"dateModified":\s*"([^"]+)"/);
    const lastmod = modMatch ? modMatch[1].slice(0, 10) : "2027-12-03";
    entries.push({ url, lastmod });
  }

  const latestMod = entries.reduce((acc, e) => (e.lastmod > acc ? e.lastmod : acc), "2027-12-03");

  const sitemap0 = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries
  .map(
    (e) => `  <url>
    <loc>${e.url}</loc>
    <lastmod>${e.lastmod}</lastmod>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  const sitemapIndex = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${DOMAIN}/sitemap-0.xml</loc>
    <lastmod>${latestMod}</lastmod>
  </sitemap>
</sitemapindex>
`;

  fs.writeFileSync(path.join(ROOT, "sitemap-0.xml"), sitemap0, "utf8");
  fs.writeFileSync(path.join(ROOT, "sitemap-index.xml"), sitemapIndex, "utf8");
  return entries.length;
}

function copyStaticToDist() {
  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(DIST, { recursive: true });

  const rootItems = fs.readdirSync(ROOT, { withFileTypes: true });
  const skipFiles = new Set([
    "package.json",
    "package-lock.json",
    ".gitignore",
    "README.md",
    "indexnow-history.json"
  ]);

  function copyRecursive(src, dest) {
    const stat = fs.statSync(src);
    if (stat.isDirectory()) {
      fs.mkdirSync(dest, { recursive: true });
      for (const child of fs.readdirSync(src)) {
        copyRecursive(path.join(src, child), path.join(dest, child));
      }
    } else {
      fs.copyFileSync(src, dest);
    }
  }

  let copiedFiles = 0;
  for (const item of rootItems) {
    if (item.name.startsWith(".") && item.name !== "_headers") continue;
    if (item.isDirectory()) {
      if (EXCLUDED_DIRS.has(item.name)) continue;
      copyRecursive(path.join(ROOT, item.name), path.join(DIST, item.name));
    } else {
      if (skipFiles.has(item.name)) continue;
      fs.copyFileSync(path.join(ROOT, item.name), path.join(DIST, item.name));
      copiedFiles++;
    }
  }
  return copiedFiles;
}

const urlCount = generateSitemaps();
copyStaticToDist();
console.log(`[build] Generated sitemap-index.xml & sitemap-0.xml (${urlCount} canonical URLs).`);
console.log(`[build] Built pure static site to ./dist successfully.`);
