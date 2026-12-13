/**
 * Shared helpers for the blog pipeline scripts (scripts/blog/*.mjs).
 *
 * TypeScript modules (guides, products, industries, authors) are loaded with
 * jiti, which the project already has through Tailwind, so the scripts run on
 * plain Node with no extra install. The "@/..." import alias is mapped to the
 * project root, as in tsconfig.json.
 */
import fs from "node:fs"
import path from "node:path"
import { createRequire } from "node:module"
import { fileURLToPath } from "node:url"
import { spawnSync } from "node:child_process"

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..")
export const GUIDES_DIR = path.join(ROOT, "content", "guides")
export const DRAFTS_DIR = path.join(ROOT, "blog", "drafts")
export const BLOG_LOG = path.join(ROOT, "blog", "blog-log.csv")
export const SITE_URL = "https://www.sheetalaromatics.com"

const require = createRequire(path.join(ROOT, "package.json"))

let jiti
/** Import a TypeScript module from the project (fresh each call: no stale cache). */
export async function importTs(file) {
  if (!jiti) {
    let createJiti
    try {
      ;({ createJiti } = require("jiti"))
    } catch {
      fail("jiti is not installed. Run `npm install` in the website folder first.")
    }
    jiti = createJiti(path.join(ROOT, "package.json"), {
      alias: { "@": ROOT },
      moduleCache: false,
      fsCache: false,
    })
  }
  return jiti.import(path.resolve(ROOT, file))
}

/** Today's date in India (the business's time zone), as YYYY-MM-DD. */
export function todayIST() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date())
}

export const SLUG_RE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
export const DRAFT_NAME_RE = /^(\d{4}-\d{2}-\d{2})-([a-z0-9]+(?:-[a-z0-9]+)*)\.ts$/

/** Published guide files: content/guides/<slug>.ts (index.ts excluded). */
export function publishedFiles() {
  return fs
    .readdirSync(GUIDES_DIR)
    .filter((f) => f.endsWith(".ts") && f !== "index.ts")
    .sort()
    .map((f) => path.join(GUIDES_DIR, f))
}

/** Draft files: blog/drafts/<YYYY-MM-DD>-<slug>.ts */
export function draftFiles() {
  if (!fs.existsSync(DRAFTS_DIR)) return []
  return fs
    .readdirSync(DRAFTS_DIR)
    .filter((f) => f.endsWith(".ts"))
    .sort()
    .map((f) => path.join(DRAFTS_DIR, f))
}

/** Resolve a draft from a path or a slug. */
export function findDraft(arg) {
  if (!arg) fail("Give a draft file or slug, e.g. npm run blog:publish -- my-guide-slug")
  const direct = path.resolve(process.cwd(), arg)
  if (fs.existsSync(direct)) return direct
  const matches = draftFiles().filter((f) => {
    const m = path.basename(f).match(DRAFT_NAME_RE)
    return m && m[2] === arg
  })
  if (matches.length === 1) return matches[0]
  if (matches.length > 1) fail(`More than one draft for "${arg}":\n  ${matches.join("\n  ")}`)
  fail(`No draft found for "${arg}" in blog/drafts/.`)
}

/* ------------------------------- blog-log.csv ------------------------------ */

export const LOG_COLUMNS = ["date", "title", "slug", "primary_keyword", "cluster", "funnel_stage", "score", "status", "url"]

function parseCsvLine(line) {
  const out = []
  let cur = ""
  let quoted = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (quoted) {
      if (ch === '"' && line[i + 1] === '"') {
        cur += '"'
        i++
      } else if (ch === '"') quoted = false
      else cur += ch
    } else if (ch === '"') quoted = true
    else if (ch === ",") {
      out.push(cur)
      cur = ""
    }
    else cur += ch
  }
  out.push(cur)
  return out
}

const csvCell = (v) => (/[",\n]/.test(String(v ?? "")) ? `"${String(v).replace(/"/g, '""')}"` : String(v ?? ""))

export function readLog() {
  if (!fs.existsSync(BLOG_LOG)) return []
  const lines = fs.readFileSync(BLOG_LOG, "utf8").split(/\r?\n/).filter((l) => l.trim())
  const header = parseCsvLine(lines.shift() ?? "")
  return lines.map((l) => Object.fromEntries(parseCsvLine(l).map((v, i) => [header[i], v])))
}

export function writeLog(rows) {
  const body = [LOG_COLUMNS.join(","), ...rows.map((r) => LOG_COLUMNS.map((c) => csvCell(r[c])).join(","))]
  fs.writeFileSync(BLOG_LOG, body.join("\n") + "\n")
}

/* --------------------------------- misc ----------------------------------- */

/** Run the project's TypeScript compiler. Returns true when it passes. */
export function typecheck(project = "tsconfig.json") {
  const tsc = path.join(ROOT, "node_modules", "typescript", "bin", "tsc")
  const r = spawnSync(process.execPath, [tsc, "--noEmit", "-p", project], { cwd: ROOT, stdio: "inherit" })
  return r.status === 0
}

export function fail(message) {
  console.error(`\n✖ ${message}\n`)
  process.exit(1)
}

export const rel = (file) => path.relative(ROOT, file).replace(/\\/g, "/")
