# Blog pipeline: 3 buyer guides a week

```
 /blog-post  ──►  blog/drafts/<date>-<slug>.ts  ──►  you review  ──►  npm run blog:publish  ──►  git push  ──►  Vercel
 (Claude)         + row in blog-log.csv              (approve)         (check, move, index,       (CI runs the     (live, in the
                  + npm run blog:check passes                           log, typecheck)            same checks)     sitemap)
```

Guides are TypeScript files, one per guide:

| Where | What |
|---|---|
| `content/guides/<slug>.ts` | Published guides (live at `/guides/<slug>`) |
| `content/guides/index.ts` | Generated list of published guides. Don't edit it (`npm run blog:index`) |
| `blog/drafts/<date>-<slug>.ts` | Drafts. Not on the site and excluded from the site build |
| `blog/site-profile.md` | Verified company facts, house rules and the **business anchor rule**. Every run obeys it |
| `blog/plan/backbone.md` | The 14 business topics that come first (growth-plan calendar + proven sellers). Status `todo` → `draft: <slug>` → `done: <slug>` |
| `blog/plan/` (other files) | Plugin output: strategy, cluster plan and map, dated calendar Dec 2026 to Feb 2027. Fills slots after the backbone |
| `blog/blog-log.csv` | Every guide and its primary keyword (prevents repeats and cannibalization) |
| `.claude/commands/blog-post.md` | The Master Prompt, run as `/blog-post` |
| `lib/content/authors.ts` | Bylines (Vidhan Shah by default), shown on the page and in the Article schema |

## Commands

| Command | What it does |
|---|---|
| `/blog-post` (in Claude Code) | Picks today's topic (Mon bottom, Wed middle, Fri top of funnel), researches, writes a draft, checks it, logs it. `/blog-post <topic>` overrides the calendar |
| `npm run blog:new -- <slug>` | Creates a draft from the template |
| `npm run blog:check` | Checks every guide and draft, then type-checks the site. Add a file path to check one draft, `--strict` to hold published guides to the new-post standard, `--no-tsc` to skip the compile |
| `npm run blog:publish -- <slug>` | **After you approve:** re-checks, stamps today's date, moves the draft to `content/guides/`, updates the index and the log, type-checks |
| `npm run blog:indexnow -- /guides/<slug>` | After the deploy: asks Bing to recrawl (Bing feeds ChatGPT search and Copilot) |

### Every guide is about our business

A guide must help a buyer choose, specify, buy, document or ship something Sheetal Aromatics supplies, or use one of
our services (export, custom manufacturing to spec, custom packaging, private labelling). Each one links catalogue
products and has a factual **"Sourcing <product> from Sheetal Aromatics"** section. Generic chemistry or news is out.
`/blog-post` takes topics from `blog/plan/backbone.md` first, and `blog:check` rejects drafts without a product link or the business section.

### What `blog:check` enforces

- **House rules (errors):** no certification claims, no "manufacturer" claims, no "worldwide", no lead times, no health claims,
  no "free samples", no "in stock", no `[TODO]` or `[OWNER TO FILL]` left in the text.
- **Facts (errors):** every CAS number must pass the CAS check digit, and catalogue products must carry their catalogue CAS.
  Product, industry, category and author slugs must exist.
- **SEO/GEO structure (errors for new drafts):** seoTitle ≤ 60, description 120–158 (aim for 140–155), a 40–60-word quickAnswer,
  "Key takeaways" first, 4–6 FAQs, 2+ https sources, ≥ 600 words, no duplicate slug or primary keyword.
- **Warnings:** prices, hype words, title overlap with an existing guide, reading time, a missing log row.

GitHub Actions (`.github/workflows/blog-check.yml`) runs `blog:check` and a production build on every push and pull request.

## Your weekly routine (about 15–30 min per guide)

1. **Mon / Wed / Fri:** open Claude Code in this website folder and type `/blog-post`.
2. Read the draft and its delivery note. Check everything listed under "a human must verify".
3. Approve it: `npm run blog:publish -- <slug>`, then `npm run build` and read `/guides/<slug>` locally.
4. `git add -A && git commit -m "Add guide: <slug>" && git push`
5. After Vercel deploys: `npm run blog:indexnow -- /guides/<slug>`, then request indexing in Google Search Console.
6. Add the back-links from older guides that the delivery note suggests.

If quality slips, publish 2 strong guides a week instead of 3 average ones. Google's spam policies target scaled, low-value content.

## One-time setup (still to do)

1. Fill in the `[OWNER TO FILL]` lines in `site-profile.md` (top 10–15 products, names of the 5+ export countries).
2. Install claude-blog. In Claude Code, type:
   `/plugin marketplace add AgriciDaniel/claude-blog`, then `/plugin install claude-blog@agricidaniel-blog`.
   Restart, then run `pip install -r requirements.txt` in the plugin folder.
   (`/blog-post` still works without it, but it then researches with plain web search.)
3. `/blog brand init`, giving it `blog/site-profile.md`.
4. Topic plan, once a quarter. Save the output in `blog/`:
   `/blog strategy "aromatic and specialty chemicals supplier and exporter, India"`,
   `/blog cluster plan "sourcing aromatic and specialty chemicals from India"`,
   `/blog calendar quarterly "aromatic and specialty chemicals export"`.
5. Check that the site and its sitemap are verified in Google Search Console and Bing Webmaster Tools.
6. **Optional, later:** once several manual runs have gone well, schedule unattended Mon/Wed/Fri 09:30 drafts with
   `powershell -ExecutionPolicy Bypass -File scripts\blog\schedule.ps1` (`-Remove` to undo). Logs go to `blog/runs/`.
   It still only writes drafts.

Already done: `robots.ts` allows every crawler (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Google-Extended).
Guides are in the sitemap and in `/llms-full.txt` automatically, with the author named.

## Upkeep

| When | What |
|---|---|
| Monthly | `/blog audit`, `/blog cannibalization` |
| Monthly | Ask ChatGPT, Perplexity and Google your 10 key buyer questions and note whether sheetalaromatics.com is cited |
| Quarterly | `/blog decay <this-quarter-GSC.csv> <last-quarter-GSC.csv>`, then refresh decaying guides (edit `content/guides/<slug>.ts`, update `dateModified`, run `npm run blog:check`) |
| Quarterly | `/blog strategy` + `/blog calendar quarterly` for the next 36–40 topics |
