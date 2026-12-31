import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, FileText, Globe2, Package, PackageSearch, ShieldCheck, Tags } from "lucide-react"

import { Button } from "@/components/ui/button"
import { HexIcon } from "@/components/brand/hex-icon"
import { Container, Eyebrow, Section, SectionHeading, Steps, type Step } from "@/components/layout/layout-primitives"
import { Reveal } from "@/components/layout/reveal"
import { CategoryTile } from "@/components/product/category-tile"
import { HeroShowcase, type ShowcaseItem } from "@/components/sections/hero-showcase"
import { IndustryList } from "@/components/sections/industry-list"
import { MolecularField } from "@/components/sections/molecular-field"
import { QualityLabVideo, SiteImage } from "@/components/sections/site-media"
import { CtaBand } from "@/components/sections/cta-band"
import { FaqList } from "@/components/sections/faq-list"
import { JsonLd } from "@/components/seo/json-ld"
import { pageMetadata, localBusinessSchema } from "@/lib/seo"
import { siteConfig, yearsOfExperience } from "@/lib/site-config"
import { featuredFaqs } from "@/lib/content/faqs"
import { cn } from "@/lib/utils"
import { categoryName, getProductBySlug, productCategories, productHref, productsDatabase } from "@/lib/catalogue"
import { productImageAlt, productImageFor } from "@/lib/catalogue/images"

export const metadata: Metadata = pageMetadata({
  title: "Chemical Supplier & Exporter, India | Sheetal Aromatics",
  description:
    `Chemical supplier & exporter from Ahmedabad, India since 2005: aromatic chemicals, PTCs, pharma intermediates, essential oils. ${siteConfig.incoterms} terms.`,
  path: "/",
  keywords: [
    "chemical supplier India",
    "chemical exporter India",
    "aromatic chemicals supplier",
    "essential oil supplier India",
    "Ayurvedic products supplier India",
    "pharma intermediates supplier",
    "phase transfer catalyst supplier India",
    "chemical supplier Ahmedabad",
    "chemical trader in Gujarat",
    "chemical traders in Ahmedabad",
    "chemical supplier in Gujarat",
    "chemical trading company India",
    "aromatic chemicals trader Ahmedabad",
    "chemical exporter Gujarat",
    "food grade chemical supplier Gujarat",
    "Sheetal Aromatics",
  ],
})

/* Products shown in the hero panel — from six different groups, so the range is
   visible at a glance rather than described. */
const heroItems: ShowcaseItem[] = [
  "benzyl-acetate",
  "clove-oil",
  "ashwagandha",
  "benzyl-triphenyl-phosphonium-chloride",
  "sodium-metal",
  "2-mercapto-5-methoxybenzimidazole",
]
  .map((slug) => getProductBySlug(slug))
  .flatMap((product) => {
    const image = product && productImageFor(product.slug)
    if (!product || !image || image.kind === "structure") return []
    const rows: ShowcaseItem["rows"] = []
    if (product.casNumber) rows.push({ label: "CAS number", value: product.casNumber, kind: "ident" })
    if (product.botanicalName) rows.push({ label: "Botanical name", value: product.botanicalName, kind: "latin" })
    if (product.molecularFormula) rows.push({ label: "Formula", value: product.molecularFormula, kind: "formula" })
    if (product.plantPart) rows.push({ label: "Plant part", value: product.plantPart })
    if (product.physicalForm) rows.push({ label: "Form", value: product.physicalForm })
    if (product.typicalGrade) rows.push({ label: "Typical grade", value: product.typicalGrade })
    return [
      {
        name: product.name,
        href: productHref(product),
        category: categoryName(product.category),
        rows: rows.slice(0, 3),
        image: image.srcSmall,
        alt: productImageAlt(product, image),
      },
    ]
  })

const countWords: Record<number, string> = { 4: "Four", 5: "Five", 6: "Six", 7: "Seven", 8: "Eight" }

const capabilities = [
  {
    icon: PackageSearch,
    title: "Specification-led sourcing",
    body: "Enquiries are handled against the grade, assay and packing you actually work to — not a fixed catalogue item that nearly fits.",
  },
  {
    icon: Globe2,
    title: "Export-oriented supply",
    body: `We hold an Importer Exporter Code (${siteConfig.registrations[1].value}) and handle enquiries from buyers outside India alongside domestic supply.`,
  },
  {
    icon: FileText,
    title: "Documentation on request",
    body: "Product specifications and the documentation your side requires are confirmed against each enquiry before an order is placed.",
  },
  {
    icon: ShieldCheck,
    title: "Consistent, direct contact",
    body: "The firm is run by its partners. Enquiries are answered by the people who source the material, not routed through a queue.",
  },
]

const exportSteps: Step[] = [
  { title: "Enquiry", body: "You send the product, quantity, specification and destination." },
  { title: "Confirmation", body: "We confirm what can be supplied and against which specification." },
  { title: "Quotation", body: "Pricing, packing and terms are quoted for your requirement." },
  { title: "Documentation", body: "Paperwork is prepared for the agreed terms and destination." },
  { title: "Despatch", body: "Shipment is coordinated and tracked through to delivery." },
]

const privateLabelPoints = [
  {
    icon: Tags,
    title: "Your label and brand",
    body: "Brand name, logo, product names and the label text your market requires.",
  },
  { icon: Package, title: "Custom pack sizes", body: "Pack sizes agreed per product, from small packs to drums." },
  {
    icon: PackageSearch,
    title: "Sourcing to your specification",
    body: "We source the material against your grade and documents.",
  },
]

export default function HomePage() {
  const stats = [
    { value: `${yearsOfExperience}+`, label: "Years in the industry" },
    { value: String(productsDatabase.length), label: "Products in our online catalogue" },
    { value: siteConfig.productPortfolio, label: siteConfig.productPortfolioLabel },
    { value: siteConfig.exportCountries, label: "Export countries" },
  ]

  return (
    <>
      {/* The featured FAQs stay visible; their FAQPage markup lives on /faq only
          (Google: mark up one instance of each question). */}
      <JsonLd data={[localBusinessSchema()]} />

      {/* ------------------------------- Hero ------------------------------ */}
      <section className="on-dark relative overflow-hidden bg-forest-900 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(60rem_40rem_at_78%_30%,rgb(27_90_63/0.55),transparent_70%)]"
        />
        <MolecularField className="opacity-70 [mask-image:linear-gradient(100deg,transparent_20%,black_60%)]" />

        <Container className="relative">
          <div className="grid gap-12 pb-12 pt-12 sm:pt-16 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:items-center lg:gap-16 lg:pb-16 lg:pt-18">
            <div>
              <Eyebrow>Chemical trader in Gujarat · since {siteConfig.establishedYear}</Eyebrow>
              <h1 className="mt-4 text-display font-semibold">
                Chemical supplier &amp; exporter from Ahmedabad, India
              </h1>
              <p className="mt-6 max-w-xl text-lead text-forest-100/85">
                {yearsOfExperience}+ years supplying aromatic chemicals, phase transfer catalysts, pharma intermediates,
                essential oils, Ayurvedic raw materials, metals, food &amp; pharma ingredients and specialty chemicals to
                manufacturers, distributors, importers and procurement teams in India and abroad, with custom
                manufacturing to your own specification.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild size="lg" variant="brass">
                  <Link href="/request-a-quote">
                    Request a Quote
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline-inverted">
                  <Link href="/products">Explore Products</Link>
                </Button>
              </div>
            </div>

            {/* Tablets and wider: on phones the category pictures follow directly below. */}
            <div className="hidden md:block">
              <HeroShowcase items={heroItems} />
            </div>
          </div>

          <dl className="grid grid-cols-2 border-t border-white/15 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={cn(
                  "flex flex-col-reverse justify-end border-white/15 py-6 pr-4 lg:py-7",
                  i % 2 === 1 && "border-l pl-5",
                  i > 1 && "border-t lg:border-t-0",
                  i > 0 && "lg:border-l lg:pl-7",
                )}
              >
                <dt className="mt-1 text-sm text-forest-100/75">{stat.label}</dt>
                <dd className="font-display text-[2rem] font-semibold leading-none tabular-nums tracking-tight">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ---------------------------- Registrations ------------------------ */}
      <section aria-label="Company registration" className="border-b border-border bg-muted">
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-4 py-5 text-sm lg:grid-cols-4">
            {[
              { k: "Constitution", v: `${siteConfig.legalForm}, Gujarat` },
              { k: "GST", v: siteConfig.registrations[0].value, ident: true },
              { k: "IEC", v: siteConfig.registrations[1].value, ident: true },
              { k: "Enquiries", v: "Export & domestic, B2B only" },
            ].map((item) => (
              <div key={item.k}>
                <dt className="text-caption text-muted-foreground">{item.k}</dt>
                <dd className={cn("mt-0.5 font-medium", item.ident && "ident")}>{item.v}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* ---------------------------- Categories --------------------------- */}
      <Section>
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <SectionHeading
              eyebrow="Product range"
              title={`${countWords[productCategories.length] ?? productCategories.length} product groups, one point of contact`}
              description="Browse the catalogue by category, or search for a product name or CAS number. Every product page carries the identifiers we hold and a direct route to an enquiry."
            />
            <Link href="/products" className="link-underline">
              View all products
              <ArrowRight aria-hidden="true" className="size-4" />
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {productCategories.map((category, i) => (
              <Reveal as="li" key={category.slug} delay={(i % 4) * 60}>
                <CategoryTile category={category} text={category.description} />
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-5">
            <div className="flex flex-col justify-between gap-5 rounded-lg bg-forest-100/70 p-6 md:flex-row md:items-center md:px-8">
              <div className="max-w-2xl">
                <h3 className="text-item font-semibold">Looking for something not listed?</h3>
                <p className="mt-1.5 text-body text-muted-foreground">
                  Our catalogue reflects what we supply most often. If you need a related product or a different grade,
                  send the specification and we will tell you what can be arranged.
                </p>
              </div>
              <Button asChild variant="outline" className="self-start md:self-center">
                <Link href="/request-a-quote">Send a specification</Link>
              </Button>
            </div>
          </Reveal>
        </Container>
      </Section>

      {/* --------------------------- Capabilities -------------------------- */}
      <Section tone="muted">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <SectionHeading
              eyebrow={`${yearsOfExperience}+ years of trusted product & export experience`}
              title="How we work with buyers"
              description={
                <>
                  <p>
                    Sheetal Aromatics has been supplying chemical and natural products since{" "}
                    {siteConfig.establishedYear}. Two decades in the same trade means we know the material, the
                    paperwork and the questions a serious buyer needs answered before placing an order.
                  </p>
                  <p className="mt-4">
                    We are a {siteConfig.legalForm.toLowerCase()} run by its partners,{" "}
                    {siteConfig.partners.map((p) => p.name).join(" and ")}.
                  </p>
                </>
              }
            />

            <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
              {capabilities.map((item, i) => (
                <Reveal as="li" key={item.title} delay={i * 60}>
                  <HexIcon icon={item.icon} />
                  <h3 className="mt-4 text-item font-semibold">{item.title}</h3>
                  <p className="mt-2 text-body text-muted-foreground">{item.body}</p>
                </Reveal>
              ))}
            </ul>
          </div>

          <Reveal className="reveal-image mt-14">
            <figure className="overflow-hidden rounded-xl bg-forest-900 sm:relative sm:aspect-video lg:aspect-[21/9]">
              <div className="relative aspect-video sm:absolute sm:inset-0 sm:aspect-auto">
                <QualityLabVideo />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 hidden bg-gradient-to-t from-forest-950/85 via-forest-950/25 to-transparent sm:block"
              />
              <figcaption className="p-5 text-white sm:absolute sm:inset-x-8 sm:bottom-7 sm:p-0">
                <p className="max-w-2xl text-body font-medium sm:text-lead">
                  Every enquiry is matched against the specification you work to — grade, assay and documentation
                  confirmed before an order is placed.
                </p>
                <p className="mt-1.5 text-xs text-white/80">Representative video</p>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </Section>

      {/* ------------------------------ Export ----------------------------- */}
      <Section>
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Global supply & export"
                title="Built around how international buyers actually procure"
                description="Overseas enquiries need more than a price. They need the specification confirmed, the packing agreed, the paperwork lined up and someone who replies. That is the part we work hardest to get right."
              />
              <Button asChild variant="outline" className="mt-7">
                <Link href="/export">
                  How we handle export enquiries
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            </div>
            <Reveal className="reveal-image">
              <div className="relative aspect-[16/10] overflow-hidden rounded-xl">
                <SiteImage name="warehouse" kenBurns representative sizes="(min-width: 1024px) 560px, 100vw" />
              </div>
            </Reveal>
          </div>
          <Steps steps={exportSteps} layout="row" className="mt-14" />
        </Container>
      </Section>

      {/* ------------------------- Private labelling ----------------------- */}
      <Section tone="muted">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Private labelling & custom packaging"
                title="Your brand. Our chemical supply expertise."
                description="Distributors, importers and new chemical brands can source products from us under their own name, in the pack sizes and labels they sell."
              />
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild>
                  <Link href="/private-label">
                    Explore private labelling
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link href="/private-label#private-label-enquiry">Send a private-label enquiry</Link>
                </Button>
              </div>
            </div>
            <ul className="surface divide-y divide-border">
              {privateLabelPoints.map((point) => (
                <li key={point.title} className="flex gap-5 p-6">
                  <HexIcon icon={point.icon} />
                  <div>
                    <h3 className="text-item font-semibold">{point.title}</h3>
                    <p className="mt-1 text-body text-muted-foreground">{point.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </Section>

      {/* ---------------------------- Local / industries -------------------- */}
      <Section>
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <SectionHeading
              eyebrow="Ahmedabad, Gujarat · India · Export"
              title={`Chemical trader in Gujarat, supplying India and ${siteConfig.exportCountries} countries`}
              description={
                <>
                  <p>
                    From our office on the Old Ahmedabad–Bhavnagar Highway we supply manufacturers across Gujarat and
                    India&apos;s industrial centres, and export to buyers in {siteConfig.exportCountries} countries. Choose
                    your industry to see the materials it typically sources from us.
                  </p>
                  <p className="mt-4">
                    <Link href="/chemical-supplier-ahmedabad-gujarat" className="link-underline inline">
                      Buying locally? Office address, hours and how local orders work
                    </Link>
                  </p>
                </>
              }
            />
            <IndustryList />
          </div>
        </Container>
      </Section>

      {/* -------------------------------- FAQ ------------------------------ */}
      <Section tone="muted">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
            <SectionHeading eyebrow="Before you enquire" title="Questions buyers ask us first" />
            <div>
              <FaqList items={featuredFaqs} />
              <Link href="/faq" className="link-underline mt-6">
                All buyer FAQs
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        title="Send us your specification"
        description="Tell us the product, quantity, grade and destination. We will come back with availability and a quotation."
      />
    </>
  )
}
