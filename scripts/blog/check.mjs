/**
 * Quality gate for guides: house rules, SEO/GEO structure, links and data integrity.
 *
 *   npm run blog:check                      # all published guides + all drafts
 *   npm run blog:check -- blog/drafts/x.ts  # only these files
 *   npm run blog:check -- --strict          # hold published guides to the draft (new-post) standard too
 *   npm run blog:check -- --no-tsc          # skip the TypeScript compile
 *
 * Drafts are always checked strictly (the full Master Prompt standard). Published
 * guides get the baseline rules, so older guides don't block a deploy.
 * Exit code 1 when there are errors. Warnings never fail the run.
 */
import path from "node:path"
import { pathToFileURL } from "node:url"
import {
  DRAFT_NAME_RE,
  DRAFTS_DIR,
  draftFiles,
  importTs,
  publishedFiles,
  readLog,
  rel,
  SLUG_RE,
  todayIST,
  typecheck,
} from "./lib/shared.mjs"
import { syncIndex } from "./sync-index.mjs"

/* ------------------------------- rule tables ------------------------------- */

/** Always errors: these break the house rules in blog/site-profile.md. */
const HOUSE_RULES = [
  {
    id: "placeholder",
    re: /\[(?:OWNER TO FILL|TODO|TBD|FILL)[^\]]*\]|\blorem ipsum\b|\bTODO\b/i,
    msg: "Unfinished placeholder text",
  },
  {
    id: "certification",
    re: /\b(?:we|our|us|sheetal aromatics)\b[^.!?]{0,80}\b(?:ISO\s?\d{3,5}|GMP|FSSAI|Halal|Kosher|REACH[- ]registered|certified|accredited)\b/i,
    msg: "Possible certification claim. Sheetal Aromatics claims no certifications",
  },
  {
    id: "manufacturer",
    re: /\b(?:we|sheetal aromatics)\s+(?:are|is)\s+(?:a|an|the)\s+(?:leading\s+|major\s+|top\s+)?manufacturers?\b|\bour\s+(?:factory|plant|manufacturing\s+(?:unit|facility|plant))\b|\bwe\s+(?:manufacture|produce)\b(?![^.!?]{0,60}\b(?:specification|spec|to order|custom)\b)/i,
    msg: "Manufacturer claim. Describe the firm as a supplier/exporter (custom manufacturing only to buyer specification)",
  },
  {
    id: "reach",
    re: /\b(?:we|our|sheetal aromatics)\b[^.!?]{0,80}\b(?:worldwide|globally|across the globe|all over the world|\d{2,}\+?\s+countries)\b/i,
    msg: 'Overstated reach. Use exactly "5+ countries"',
  },
  {
    id: "lead-time",
    re: /\b(?:lead time|delivery|dispatch|ships?|shipped)\b[^.!?]{0,40}\b\d+\s*(?:-|–|to)?\s*\d*\s*(?:working\s+|business\s+)?(?:days|weeks)\b/i,
    msg: "Lead time stated. House rule: no lead times",
  },
  {
    id: "health-claim",
    re: /\b(?:cures?|heals?|treats?\s+(?:diabetes|cancer|anxiety|stress|arthritis|infections?|diseases?)|boosts?\s+(?:immunity|immune)|anti-?cancer|prevents?\s+(?:disease|cancer|infection))\b/i,
    msg: "Health claim. Never make health claims (Ayurvedic/botanical products included)",
  },
  { id: "free-sample", re: /\bfree\s+samples?\b/i, msg: 'Sample terms are confirmed per enquiry. Never promise "free samples"' },
  {
    id: "stock",
    re: /\b(?:we|always|ready)\b[^.!?]{0,20}\bin stock\b|\bex-stock\b/i,
    msg: 'Stock claim. Say "sourced on request"',
  },
]

/** Warnings: usually wrong, but a human decides. */
const SOFT_RULES = [
  {
    id: "price",
    re: /(?:₹|\bRs\.?\s?|\bINR\s?|\bUSD\s?|US\$\s?|\$|€|\bEUR\s?)\d/,
    msg: "Currency amount. Prices are not allowed; a market statistic needs a named source and year",
  },
  {
    id: "hype",
    re: /\b(?:delve|unlock|game[- ]?changer|revolutionary|cutting[- ]edge|seamless(?:ly)?|world[- ]class|best[- ]in[- ]class|in today's (?:fast-paced )?world|leading supplier|top[- ]quality|one-stop)\b/i,
    msg: "Hype or filler wording (see VOICE rules)",
  },
]

/* --------------------------------- helpers -------------------------------- */

const words = (s) => (s.match(/\b[\w'’-]+\b/g) ?? []).length

function guideTexts(g) {
  const out = [g.title, g.seoTitle, g.description, g.audience, g.quickAnswer?.question, g.quickAnswer?.answer]
  for (const s of g.sections ?? []) {
    out.push(s.heading, ...(s.paragraphs ?? []), ...(s.list ?? []))
    if (s.table) out.push(s.table.caption, ...s.table.columns, ...s.table.rows.flat())
  }
  for (const f of g.faqs ?? []) out.push(f.question, f.answer)
  return out.filter((t) => typeof t === "string" && t.trim())
}

/** CAS Registry Number check digit. */
function casValid(cas) {
  const [a, b, check] = cas.split("-")
  const digits = (a + b).split("").reverse()
  const sum = digits.reduce((acc, d, i) => acc + Number(d) * (i + 1), 0)
  return sum % 10 === Number(check)
}

const tokens = (s) =>
  new Set(
    s
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, " ")
      .split(/\s+/)
      .filter((w) => w.length > 3 && !["guide", "choosing", "between", "what", "your", "from", "with", "india"].includes(w)),
  )
function overlap(a, b) {
  const A = tokens(a)
  const B = tokens(b)
  const inter = [...A].filter((x) => B.has(x)).length
  return inter / Math.max(1, Math.min(A.size, B.size))
}

const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")

function isValidDate(s) {
  return /^\d{4}-\d{2}-\d{2}$/.test(s ?? "") && !Number.isNaN(new Date(s + "T00:00:00Z").getTime())
}

/* ---------------------------------- check --------------------------------- */

function checkGuide(g, ctx) {
  const { file, kind, strict, products, industries, categories, authors } = ctx
  const errors = []
  const warnings = []
  const E = (m) => errors.push(m)
  const W = (m) => warnings.push(m)
  const S = (m) => (strict ? E(m) : W(m)) // error for new posts, warning for older guides

  if (!g || typeof g !== "object") return { errors: ["No default export. Use: const guide: Guide = {…}; export default guide"], warnings }

  // Identity and file name
  if (!SLUG_RE.test(g.slug ?? "")) E(`slug "${g.slug}" must be lowercase words joined by hyphens`)
  const base = path.basename(file)
  if (kind === "published" && base !== `${g.slug}.ts`) E(`file must be named ${g.slug}.ts`)
  if (kind === "draft") {
    const m = base.match(DRAFT_NAME_RE)
    if (!m) E("draft file must be named <YYYY-MM-DD>-<slug>.ts")
    else if (m[2] !== g.slug) E(`draft file name slug "${m[2]}" does not match guide slug "${g.slug}"`)
  }
  if ((g.slug ?? "").split("-").length > 8) W("slug is long. Keep it to the primary keyword")

  // Titles and description
  if (!g.title) E("title (H1) is missing")
  if (!g.seoTitle) E("seoTitle is missing")
  else if (g.seoTitle.length > 60) E(`seoTitle is ${g.seoTitle.length} characters (max 60)`)
  const d = g.description ?? ""
  if (!d) E("description is missing")
  else if (d.length > 158) E(`description is ${d.length} characters (max 158)`)
  else if (d.length < 120) S(`description is ${d.length} characters (aim for 140–155)`)
  else if (d.length < 140 || d.length > 155) W(`description is ${d.length} characters (aim for 140–155)`)

  // Dates and author
  const today = todayIST()
  for (const key of ["datePublished", "dateModified"]) {
    if (!isValidDate(g[key])) E(`${key} must be a real date in YYYY-MM-DD form`)
    else if (g[key] > today) E(`${key} ${g[key]} is in the future`)
  }
  if (isValidDate(g.datePublished) && isValidDate(g.dateModified) && g.dateModified < g.datePublished)
    E("dateModified is earlier than datePublished")
  if (g.author !== undefined && !authors.has(g.author)) E(`author "${g.author}" is not in lib/content/authors.ts`)
  if (strict && g.author === undefined) W("author not set. The byline will use the default author")

  // Structure (GEO)
  const sections = g.sections ?? []
  if (sections.length < 3) S(`only ${sections.length} sections (need at least 3)`)
  if (strict) {
    const first = sections[0]
    if (!first || !/key takeaways/i.test(first.heading)) E('first section must be "Key takeaways"')
    else if (!first.list || first.list.length < 3 || first.list.length > 5) E("Key takeaways needs 3–5 bullets in `list`")
  }
  for (const s of sections) {
    if (!s.heading) E("a section has no heading")
    if (!s.paragraphs?.length && !s.list?.length && !s.table) E(`section "${s.heading}" is empty`)
    if (s.table) {
      const n = s.table.columns.length
      s.table.rows.forEach((r, i) => r.length !== n && E(`table "${s.table.caption}" row ${i + 1} has ${r.length} cells, expected ${n}`))
    }
  }
  const headings = sections.map((s) => s.heading)
  const dupHeading = headings.find((h, i) => headings.indexOf(h) !== i)
  if (dupHeading) E(`duplicate section heading "${dupHeading}"`)

  if (!g.quickAnswer) S("quickAnswer is missing (the direct answer AI engines quote)")
  else {
    const n = words(g.quickAnswer.answer ?? "")
    if (n < 30 || n > 80) S(`quickAnswer is ${n} words (aim for 40–60)`)
    else if (n < 40 || n > 60) W(`quickAnswer is ${n} words (aim for 40–60)`)
  }

  const faqs = g.faqs ?? []
  if (faqs.length < 4 || faqs.length > 6) S(`${faqs.length} FAQs (need 4–6)`)
  faqs.forEach((f) => {
    if (!f.question?.trim().endsWith("?")) W(`FAQ "${f.question}" should be phrased as a question`)
    if (words(f.answer ?? "") > 120) W(`FAQ answer to "${f.question}" is long (keep to 2–4 sentences)`)
  })

  // Sources
  const sources = g.sources ?? []
  if (sources.length < 2) S(`${sources.length} sources (need at least 2 authoritative sources)`)
  const hrefs = sources.map((s) => s.href)
  sources.forEach((s) => {
    if (!/^https:\/\//.test(s.href ?? "")) E(`source "${s.label}" must be an https:// URL`)
    if (!s.label?.trim()) E(`source ${s.href} has no label`)
  })
  const dupSrc = hrefs.find((h, i) => hrefs.indexOf(h) !== i)
  if (dupSrc) E(`duplicate source ${dupSrc}`)

  // Internal links
  for (const p of g.relatedProducts ?? []) if (!products.has(p)) E(`relatedProducts: "${p}" is not a product slug in lib/catalogue/products/`)
  for (const i of g.relatedIndustries ?? []) if (!industries.has(i)) E(`relatedIndustries: "${i}" is not an industry slug in lib/content/industries.ts`)
  for (const c of g.relatedCategories ?? []) if (!categories.has(c)) E(`relatedCategories: "${c}" is not a category slug`)
  const linkCount = (g.relatedProducts?.length ?? 0) + (g.relatedIndustries?.length ?? 0) + (g.relatedCategories?.length ?? 0)
  if (strict && linkCount < 3) W(`only ${linkCount} internal links (aim for 3–5 related products/industries/categories)`)

  // Business anchor rule (blog/site-profile.md): every guide sells something we supply
  const anchored = (g.relatedProducts?.length ?? 0) + (g.relatedCategories?.length ?? 0) > 0 || g.appliesToAllProducts
  if (!anchored)
    S("not anchored to the business: link at least one catalogue product or category, or mark it a general buyer guide (appliesToAllProducts)")
  if (strict && !sections.some((s) => /sheetal aromatics/i.test(s.heading ?? "")))
    E('missing the business section: add a section headed "Sourcing <product> from Sheetal Aromatics" (or "Buying <topic> from Sheetal Aromatics")')

  // Length and reading time
  const texts = guideTexts(g)
  const total = texts.reduce((n, t) => n + words(t), 0)
  if (strict && total < 600) E(`only ${total} words. Too thin to publish`)
  else if (strict && total < 1000) W(`${total} words. Most intents need 1,200–2,200`)
  const expected = Math.max(1, Math.round(total / 220))
  if (Math.abs((g.readingMinutes ?? 0) - expected) > Math.max(1, expected * 0.4))
    W(`readingMinutes is ${g.readingMinutes}, but ${total} words reads in about ${expected}`)

  // House rules and wording
  for (const t of texts) {
    for (const r of HOUSE_RULES) {
      const m = t.match(r.re)
      if (m) E(`${r.msg}: “…${m[0]}…”`)
    }
    for (const r of SOFT_RULES) {
      const m = t.match(r.re)
      if (m) W(`${r.msg}: “…${m[0]}…”`)
    }
  }

  // CAS numbers: check digit, and agreement with the catalogue
  const seen = new Set()
  for (const t of texts) {
    for (const [cas] of t.matchAll(/\b\d{2,7}-\d{2}-\d\b/g)) {
      if (seen.has(cas)) continue
      seen.add(cas)
      if (!casValid(cas)) E(`CAS ${cas} fails the CAS check digit. It is not a real CAS number`)
    }
  }
  for (const slug of g.relatedProducts ?? []) {
    const p = products.get(slug)
    if (!p?.casNumber) continue
    // Leading \b so "Methyl Triphenyl…" is not read as "(M)ethyl Triphenyl…"
    const re = new RegExp(`\\b${escapeRe(p.name)}[^.;]{0,40}?\\b(\\d{2,7}-\\d{2}-\\d)\\b`, "gi")
    for (const t of texts)
      for (const m of t.matchAll(re))
        if (!p.casNumber.includes(m[1])) E(`${p.name} is shown with CAS ${m[1]}, but the catalogue says ${p.casNumber}`)
  }

  return { errors, warnings }
}

/* ----------------------------------- run ---------------------------------- */

export async function runCheck({ files = [], strictAll = false, tsc = true } = {}) {
  const [{ productsDatabase, productCategories }, { industries }, { authors }] = await Promise.all([
    importTs("lib/catalogue/index.ts"),
    importTs("lib/content/industries.ts"),
    importTs("lib/content/authors.ts"),
  ])
  const base = {
    products: new Map(productsDatabase.map((p) => [p.slug, p])),
    industries: new Set(industries.map((i) => i.slug)),
    categories: new Set(productCategories.map((c) => c.slug)),
    authors: new Set(authors.map((a) => a.slug)),
  }

  const all = [
    ...publishedFiles().map((file) => ({ file, kind: "published" })),
    ...draftFiles().map((file) => ({ file, kind: "draft" })),
  ]
  const targets = files.length
    ? files.map((f) => {
        const file = path.resolve(process.cwd(), f)
        return { file, kind: file.startsWith(DRAFTS_DIR) ? "draft" : "published" }
      })
    : all

  // Load every guide (targets + the rest, for duplicate and overlap checks)
  const loaded = new Map()
  for (const item of [...all, ...targets]) {
    if (loaded.has(item.file)) continue
    try {
      const mod = await importTs(item.file)
      loaded.set(item.file, { ...item, guide: mod.default })
    } catch (err) {
      loaded.set(item.file, { ...item, guide: undefined, loadError: String(err?.message ?? err).split("\n")[0] })
    }
  }

  const log = readLog()
  let errorCount = 0
  let warnCount = 0
  const published = [...loaded.values()].filter((x) => x.kind === "published" && x.guide)

  for (const t of targets) {
    const item = loaded.get(t.file)
    const strict = t.kind === "draft" || strictAll
    const result = item.loadError
      ? { errors: [`Could not load: ${item.loadError}`], warnings: [] }
      : checkGuide(item.guide, { ...base, file: t.file, kind: t.kind, strict })
    const g = item.guide

    if (g?.slug) {
      // Duplicate slugs and overlap with published guides
      for (const other of published) {
        if (other.file === t.file) continue
        if (other.guide.slug === g.slug)
          result.errors.push(`slug "${g.slug}" is already used by ${rel(other.file)}. Update that guide instead`)
        else if (t.kind === "draft" && overlap(g.title ?? "", other.guide.title ?? "") >= 0.6)
          result.warnings.push(`title overlaps "${other.guide.title}". Check for cannibalization`)
      }
      // blog-log.csv
      const rows = log.filter((r) => r.slug === g.slug)
      if (t.kind === "published" && !rows.some((r) => r.status === "published"))
        result.warnings.push("no published row in blog/blog-log.csv")
      if (t.kind === "draft" && !rows.length) result.warnings.push("no row in blog/blog-log.csv (add one with status draft-ready)")
      const kw = rows[0]?.primary_keyword?.toLowerCase()
      if (kw) {
        const clash = log.find((r) => r.slug !== g.slug && r.primary_keyword?.toLowerCase() === kw)
        if (clash) result.errors.push(`primary keyword "${kw}" is already targeted by ${clash.slug}`)
      }
    }

    errorCount += result.errors.length
    warnCount += result.warnings.length
    const mark = result.errors.length ? "✖" : result.warnings.length ? "⚠" : "✔"
    console.log(`${mark} ${rel(t.file)}  (${t.kind}${strict ? ", strict" : ""})`)
    for (const e of result.errors) console.log(`    ✖ ${e}`)
    for (const w of result.warnings) console.log(`    ⚠ ${w}`)
  }

  if (!files.length && !syncIndex({ check: true })) {
    console.log("✖ content/guides/index.ts is out of date. Run: npm run blog:index")
    errorCount++
  }

  if (tsc) {
    console.log("\nTypeScript (site + drafts)…")
    if (!typecheck("tsconfig.blog.json")) errorCount++
  }

  console.log(`\n${targets.length} guide file(s): ${errorCount} error(s), ${warnCount} warning(s)`)
  return errorCount === 0
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2)
  const ok = await runCheck({
    files: args.filter((a) => !a.startsWith("--")),
    strictAll: args.includes("--strict"),
    tsc: !args.includes("--no-tsc"),
  })
  process.exit(ok ? 0 : 1)
}
