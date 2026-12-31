#!/usr/bin/env node
/**
 * ShipSafe Lite (Free Open-Source Preview — 8 Core Checks)
 * MIT License
 *
 * Full ShipSafe Audit kit: https://mrgoldmass.github.io/shipsafe-audit/
 * Source: https://github.com/Mrgoldmass/shipsafe-audit
 *
 * Privacy: runs locally. Reads files from disk. Makes no network requests.
 */
import fs from "node:fs";
import path from "node:path";

const RULES = [
  { id: "LITE-1", sev: "CRITICAL", title: "Hardcoded OpenAI Key", re: /\bsk-(?:proj-|live-|test-)?[A-Za-z0-9_-]{24,}\b/g },
  { id: "LITE-2", sev: "CRITICAL", title: "Hardcoded Stripe Secret Key", re: /\b(?:sk|rk)_(?:live|test)_[A-Za-z0-9]{16,}\b/g },
  { id: "LITE-3", sev: "CRITICAL", title: "Secret with Public Client Prefix (VITE_/NEXT_PUBLIC_)", re: /\b(?:VITE|NEXT_PUBLIC|REACT_APP)_[A-Z0-9_]*(?:SECRET|SERVICE_ROLE|PRIVATE|PASSWORD|OPENAI|STRIPE_SECRET)[A-Z0-9_]*\b/g },
  { id: "LITE-4", sev: "CRITICAL", title: "Supabase RLS USING (true)", re: /CREATE\s+POLICY[\s\S]{0,200}?USING\s*\(\s*true\s*\)/gi },
  { id: "LITE-5", sev: "CRITICAL", title: "RLS Explicitly Disabled", re: /DISABLE\s+ROW\s+LEVEL\s+SECURITY/gi },
  { id: "LITE-6", sev: "HIGH", title: "Wildcard CORS (*)", re: /Access-Control-Allow-Origin['"\s:]+\*/gi },
  { id: "LITE-7", sev: "HIGH", title: "dangerouslySetInnerHTML", re: /dangerouslySetInnerHTML/g },
  { id: "LITE-8", sev: "CRITICAL", title: "Dynamic eval()", re: /\beval\s*\(/g },
];

const IGNORE = new Set(["node_modules", ".git", ".next", "dist", "build"]);
const targetArg = process.argv[2] || ".";
const target = path.resolve(targetArg);
const hits = [];

function usageAndExit(message, code) {
  if (message) console.error(message);
  console.error("Usage: node cli/shipsafe-lite.mjs <path>");
  process.exit(code);
}

if (process.argv.includes("-h") || process.argv.includes("--help")) {
  console.log("ShipSafe Lite — 8 local security checks. No network.");
  console.log("Usage: node cli/shipsafe-lite.mjs <path>");
  process.exit(0);
}

let stat;
try {
  stat = fs.statSync(target);
} catch {
  usageAndExit(`Path not found: ${targetArg}`, 1);
}

if (!stat.isDirectory() && !stat.isFile()) {
  usageAndExit(`Not a file or directory: ${targetArg}`, 1);
}

function scanFile(filePath) {
  let txt;
  try {
    txt = fs.readFileSync(filePath, "utf8");
  } catch {
    return;
  }
  for (const r of RULES) {
    if (new RegExp(r.re.source, r.re.flags).test(txt)) {
      hits.push({ ...r, file: path.relative(target, filePath) || path.basename(filePath) });
    }
  }
}

function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (IGNORE.has(e.name)) continue;
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(?:js|mjs|ts|tsx|jsx|sql|env)$|^\.env/.test(e.name)) {
      scanFile(p);
    }
  }
}

if (stat.isFile()) scanFile(target);
else walk(target);

console.log(`ShipSafe Lite: ${hits.length} findings across 8 core checks.`);
for (const h of hits) console.log(`  [${h.sev}] ${h.id} ${h.title} -> ${h.file}`);
console.log("\nPrivacy: this scan ran locally and made no network requests.");
console.log("Full ShipSafe Audit kit (32 scanner rules, reports, SQL and middleware starter templates):");
console.log("https://mrgoldmass.github.io/shipsafe-audit/");
