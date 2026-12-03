#!/usr/bin/env node
// Zero-dependency Node runner for JSDoc-typed .ts audit scripts (works on Node 20+)
import fs from "node:fs";
import path from "node:path";

const target = process.argv[2];
if (!target) {
  console.error("Usage: node scripts/run-ts.mjs <script.ts>");
  process.exit(1);
}

const absPath = path.resolve(process.cwd(), target);
const source = fs.readFileSync(absPath, "utf8");
const encoded = Buffer.from(source, "utf8").toString("base64");
await import(`data:text/javascript;base64,${encoded}`);
