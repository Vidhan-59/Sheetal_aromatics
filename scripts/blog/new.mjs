/**
 * Creates a new draft guide from the house template.
 *
 *   npm run blog:new -- <slug>
 *
 * Writes blog/drafts/<today>-<slug>.ts. Every [TODO] must be replaced before
 * `npm run blog:check` passes.
 */
import fs from "node:fs"
import path from "node:path"
import { DRAFTS_DIR, fail, publishedFiles, rel, SLUG_RE, todayIST } from "./lib/shared.mjs"

const slug = process.argv[2]
if (!slug || !SLUG_RE.test(slug)) fail("Usage: npm run blog:new -- <slug>   (lowercase words joined by hyphens)")
if (publishedFiles().some((f) => path.basename(f, ".ts") === slug))
  fail(`A published guide already uses "${slug}". Update content/guides/${slug}.ts instead.`)

const today = todayIST()
const file = path.join(DRAFTS_DIR, `${today}-${slug}.ts`)
if (fs.existsSync(file)) fail(`${rel(file)} already exists.`)

const template = `import type { Guide } from "@/lib/content/guides"

/**
 * DRAFT. Not on the site until published with: npm run blog:publish -- ${slug}
 * Rules: blog/site-profile.md and .claude/commands/blog-post.md. Check with: npm run blog:check -- ${rel(file)}
 */
const guide: Guide = {
  slug: "${slug}",
  /** H1. Contains the primary keyword. */
  title: "[TODO title]",
  /** Title tag, max 60 characters, primary keyword near the start. */
  seoTitle: "[TODO seo title]",
  /** The main query answered directly in 40–60 words. */
  quickAnswer: {
    question: "[TODO main question?]",
    answer: "[TODO direct answer]",
  },
  /** Meta description, 140–155 characters. */
  description: "[TODO description]",
  datePublished: "${today}",
  dateModified: "${today}",
  author: "vidhan-shah",
  readingMinutes: 1,
  audience: "[TODO who this guide is for]",
  sections: [
    {
      heading: "Key takeaways",
      paragraphs: [],
      list: ["[TODO takeaway 1]", "[TODO takeaway 2]", "[TODO takeaway 3]"],
    },
    {
      heading: "[TODO question-style H2]",
      paragraphs: ["[TODO start with a 1–2 sentence direct answer, then explain]"],
    },
    {
      /** Required (business anchor rule): verified facts only. Grade/CAS from lib/catalogue/products/, documents, ports, Incoterms, packing, samples per enquiry. */
      heading: "Sourcing [TODO product] from Sheetal Aromatics",
      paragraphs: ["[TODO practical buyer information, then the CTA]"],
    },
  ],
  relatedProducts: [],
  relatedIndustries: [],
  relatedCategories: [],
  sources: [],
  faqs: [],
}

export default guide
`

fs.mkdirSync(DRAFTS_DIR, { recursive: true })
fs.writeFileSync(file, template)
console.log(`Created ${rel(file)}`)
