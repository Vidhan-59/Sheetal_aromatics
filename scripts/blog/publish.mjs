/**
 * Publishes an approved draft. Run it only after a human has read and approved the draft.
 *
 *   npm run blog:publish -- <slug | blog/drafts/<file>.ts>
 *
 * 1. Runs the strict check on the draft (stops on any error)
 * 2. Sets datePublished and dateModified to today
 * 3. Moves it to content/guides/<slug>.ts and regenerates the index
 * 4. Marks the row in blog/blog-log.csv as published, with the URL
 * 5. Type-checks the site
 * It never commits, pushes or deploys. Those steps stay with you.
 */
import fs from "node:fs"
import path from "node:path"
import { DRAFT_NAME_RE, fail, findDraft, GUIDES_DIR, readLog, rel, ROOT, SITE_URL, todayIST, typecheck, writeLog } from "./lib/shared.mjs"
import { runCheck } from "./check.mjs"
import { syncIndex } from "./sync-index.mjs"

const draft = findDraft(process.argv[2])
const match = path.basename(draft).match(DRAFT_NAME_RE)
if (!match) fail(`${rel(draft)} is not named <YYYY-MM-DD>-<slug>.ts`)
const slug = match[2]
const target = path.join(GUIDES_DIR, `${slug}.ts`)
if (fs.existsSync(target)) fail(`${rel(target)} already exists.`)

console.log(`Checking ${rel(draft)}…\n`)
if (!(await runCheck({ files: [draft], tsc: false }))) fail("Fix the errors above, then publish again.")

const today = todayIST()
let source = fs.readFileSync(draft, "utf8")
source = source
  .replace(/datePublished:\s*"[^"]*"/, `datePublished: "${today}"`)
  .replace(/dateModified:\s*"[^"]*"/, `dateModified: "${today}"`)
  .replace(/\/\*\*\n \* DRAFT\.[\s\S]*?\*\/\n/, "")
fs.writeFileSync(target, source)
fs.unlinkSync(draft)
console.log(`\nMoved ${rel(draft)} → ${rel(target)}`)
syncIndex()

const url = `${SITE_URL}/guides/${slug}`
const rows = readLog()
const row = rows.find((r) => r.slug === slug)
if (row) Object.assign(row, { date: today, status: "published", url })
else {
  rows.push({ date: today, title: "", slug, primary_keyword: "", cluster: "", funnel_stage: "", score: "", status: "published", url })
  console.log("⚠ No blog-log.csv row existed. Added one; fill in title, keyword, cluster and funnel stage.")
}
writeLog(rows)
console.log("Updated blog/blog-log.csv")

// Mark the topic done in the business backbone, if it came from there
const backbone = path.join(ROOT, "blog", "plan", "backbone.md")
if (fs.existsSync(backbone)) {
  const text = fs.readFileSync(backbone, "utf8")
  const next = text.replace(new RegExp(`\\| draft: ${slug} \\|`, "g"), `| done: ${slug} |`)
  if (next !== text) {
    fs.writeFileSync(backbone, next)
    console.log("Marked the topic done in blog/plan/backbone.md")
  }
}

console.log("\nTypeScript…")
if (!typecheck()) fail("Type errors. The guide is in place, but fix these before building.")

console.log(`
✔ Published locally: ${url}

Next:
  1. npm run build, then npm run start, and read /guides/${slug}
  2. git add -A && git commit -m "Add guide: ${slug}" && git push   (Vercel deploys)
  3. After the deploy: npm run blog:indexnow -- /guides/${slug}
     and request indexing for the URL in Google Search Console
  4. Add the suggested links from older guides (see the draft's delivery note)
`)
