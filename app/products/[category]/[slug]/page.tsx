import type React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, BookOpen, FileText, Info, MessageCircle, Package, Phone, TriangleAlert } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { FaqList } from "@/components/sections/faq-list"
import { Container, DataRow, Section } from "@/components/layout/layout-primitives"
import { MolecularFormula } from "@/components/product/product-visual"
import { ProductImage } from "@/components/product/product-image"
import { ProductCard } from "@/components/product/product-card"
import { QuoteForm } from "@/components/forms/quote-form"
import { TrackViewItem } from "@/components/analytics/track-view-item"
import { TrustPoints } from "@/components/sections/trust-points"
import { EmailEnquiryButton } from "@/components/forms/email-enquiry-button"
import { JsonLd } from "@/components/seo/json-ld"
import { BASE_URL, faqSchema, pageMetadata, productSchema } from "@/lib/seo"
import { mailtoLink, productEnquiryMessage, siteConfig, whatsappLink } from "@/lib/site-config"
import { productImageFor, productStructureFor } from "@/lib/catalogue/images"
import { categoryPalette } from "@/components/product/product-visual"
import { industriesForProduct, industryHref } from "@/lib/content/industries"
import { guidesForProduct } from "@/lib/content/guides"
import { productFaqs, productOverview, productSections } from "@/lib/catalogue/content"
import {
  allProducts,
  getCategory,
  getProduct,
  getRelatedProducts,
  productSeoDescription,
  productSeoTitle,
  type Product,
} from "@/lib/catalogue"

type Params = Promise<{ category: string; slug: string }>

/** Anchor for a long-form section heading, e.g. "Regulatory & shipping notes" → "regulatory-shipping-notes". */
function sectionId(heading: string): string {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}

/**
 * Key facts as one captioned table: the owner-supplied typical analysis first,
 * then identifiers, regulation, trade terms and documents. Used for mixtures
 * and waste streams, which have a composition instead of a CAS number.
 */
function KeyFactsTable({ product }: { product: Product }) {
  const facts: [string, string][] = [
    ["CAS number", product.casNumber ?? (product.mixture ? "Not applicable (mixture)" : "Confirmed on enquiry")],
    ...(product.hsCode
      ? [["HS code", product.hsCodeNote ? `${product.hsCode} (${product.hsCodeNote})` : product.hsCode] as [string, string]]
      : []),
    ...(product.unNumber ? [["UN number (transport)", product.unNumber] as [string, string]] : []),
    ...(product.regulatory ?? []).map((r): [string, string] => [r.label, r.value]),
    ["Physical form", product.physicalForm ?? "On enquiry"],
    ["Packing", product.packaging?.length ? "Standard sizes below; custom sizes on request" : "On enquiry"],
    ["Lot size & availability", "On enquiry"],
    ["Documents", product.documents ?? "COA and SDS on request"],
  ]
  const cell = "border-t border-border px-4 py-3 align-top sm:px-5"

  return (
    <div className="mt-6 overflow-x-auto rounded-lg border border-border bg-card">
      <table className="w-full border-collapse text-left text-sm">
        <caption className="px-4 py-3 text-left font-semibold sm:px-5">{product.name}: typical analysis and key facts</caption>
        <thead>
          <tr className="bg-muted text-xs uppercase tracking-[0.12em] text-muted-foreground">
            <th scope="col" className="px-4 py-2.5 font-medium sm:px-5">Parameter</th>
            <th scope="col" className="px-4 py-2.5 font-medium sm:px-5">Typical value</th>
          </tr>
        </thead>
        <tbody>
          {product.composition?.map((row) => (
            <tr key={row.component}>
              <th scope="row" className={`${cell} font-medium`}>
                {row.component}
                {row.note && <span className="block text-xs font-normal text-muted-foreground">{row.note}</span>}
              </th>
              <td className={`${cell} font-mono tabular-nums`}>{row.value}</td>
            </tr>
          ))}
        </tbody>
        <tbody>
          {facts.map(([label, value]) => (
            <tr key={label}>
              <th scope="row" className={`${cell} font-medium`}>
                {label}
              </th>
              <td className={`${cell} text-muted-foreground`}>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-border px-4 py-3 text-xs text-muted-foreground sm:px-5">
        Typical analysis; each lot is assayed.
      </p>
    </div>
  )
}

/** Further own photographs of the material, as thumbnails linking to the full-size image. */
function MorePhotos({ product }: { product: Product }) {
  const image = productImageFor(product.slug)
  if (image?.kind !== "own" || !image.more?.length) return null
  return (
    <div className="grid grid-cols-3 gap-2 border-t border-border bg-card p-2">
      {image.more.map((photo) => (
        <a
          key={photo.src}
          href={photo.src}
          target="_blank"
          rel="noopener"
          className="relative block aspect-[4/3] overflow-hidden rounded-sm border border-border"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- static WebP renditions, sized by srcSet */}
          <img
            src={photo.src.replace(/\.webp$/, "-600.webp")}
            srcSet={`${photo.src.replace(/\.webp$/, "-600.webp")} 600w, ${photo.src.replace(/\.webp$/, "-800.webp")} 800w`}
            sizes="200px"
            alt={photo.alt}
            width={600}
            height={450}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        </a>
      ))}
    </div>
  )
}

/** States what the image is and credits it, as the photo licences require. */
function ImageCaption({ product }: { product: Product }) {
  const image = productImageFor(product.slug)
  const link = "underline underline-offset-2 hover:text-foreground"

  if (image?.kind === "own") {
    return (
      <>
        Photo{image.more?.length ? "s" : ""}: {image.alt}
        {image.more?.length ? `; ${image.more.map((p) => p.alt.charAt(0).toLowerCase() + p.alt.slice(1)).join("; ")}` : ""}. Material
        supplied by {siteConfig.name}; appearance can vary from lot to lot.
      </>
    )
  }

  if (image?.kind === "photo") {
    return (
      <>
        {image.representative ? "Representative photo" : "Photo"}: {image.alt}
        {image.representative ? " — not a photograph of supplied material" : ""}. By {image.credit.author},{" "}
        {image.credit.licenseUrl ? (
          <a href={image.credit.licenseUrl} className={link} target="_blank" rel="noopener noreferrer license">
            {image.credit.license}
          </a>
        ) : (
          image.credit.license
        )}
        , via{" "}
        <a href={image.credit.sourceUrl} className={link} target="_blank" rel="noopener noreferrer">
          Wikimedia Commons
        </a>
        .
      </>
    )
  }

  if (image?.kind === "generated") {
    return (
      <>
        Illustrative image: {image.alt.charAt(0).toLowerCase() + image.alt.slice(1)}, created with AI from this product&apos;s
        documented appearance. Not a photograph of supplied material — appearance can vary by grade and lot.
      </>
    )
  }

  if (image?.kind === "structure") {
    return (
      <>
        Chemical structure of {product.name}, drawn from{" "}
        <a
          href={`https://pubchem.ncbi.nlm.nih.gov/compound/${image.pubchemCid}`}
          className={link}
          target="_blank"
          rel="noopener noreferrer"
        >
          PubChem CID {image.pubchemCid}
        </a>
        . Not a photograph of supplied material.
      </>
    )
  }

  return (
    <>
      Technical illustration generated from this product&apos;s own record — physical form
      {product.molecularFormula ? " and molecular formula" : ""}. Not a photograph of supplied material.
    </>
  )
}

export function generateStaticParams() {
  // Drafts build too, so they can be reviewed at their URL; they are noindex and unlisted.
  return allProducts.map((product) => ({ category: product.category, slug: product.slug }))
}

export const dynamicParams = false

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { category, slug } = await params
  const product = getProduct(category, slug)
  if (!product) return {}

  return pageMetadata({
    title: productSeoTitle(product),
    absoluteTitle: true,
    description: productSeoDescription(product),
    path: `/products/${product.category}/${product.slug}`,
    ogImage: `${BASE_URL}/products/${product.category}/${product.slug}/opengraph-image`,
    index: !product.draft,
    keywords: [
      `${product.name} supplier`,
      ...(product.wasteStream ? [] : [`${product.name} exporter`]),
      ...(product.casNumber ? [`CAS ${product.casNumber}`] : []),
      ...product.keywords.slice(0, 6),
    ],
  })
}

export default async function ProductPage({ params }: { params: Params }) {
  const { category: categorySlug, slug } = await params
  const product = getProduct(categorySlug, slug)
  if (!product) notFound()

  const category = getCategory(product.category)!
  const related = getRelatedProducts(product)
  const enquiry = product.enquiryMessage ?? productEnquiryMessage(product.name)
  const productIndustries = industriesForProduct(product)
  const structure = productStructureFor(product.slug)
  const specRequest = product.wasteStream
    ? `Hello, please share the latest assay report and SDS for ${product.name}.`
    : `Hello, please share the specification sheet, COA and SDS for ${product.name}${
        product.casNumber ? ` (CAS ${product.casNumber})` : ""
      }.`

  const specs: { label: string; value: React.ReactNode }[] = [
    { label: "Product name", value: product.name },
    ...(product.botanicalName ? [{ label: "Botanical name", value: <i>{product.botanicalName}</i> }] : []),
    ...(product.plantPart ? [{ label: "Plant part", value: product.plantPart }] : []),
    ...(product.casNumber ? [{ label: "CAS number", value: product.casNumber }] : []),
    ...(product.molecularFormula
      ? [{ label: "Molecular formula", value: <MolecularFormula formula={product.molecularFormula} /> }]
      : []),
    ...(product.molecularWeight ? [{ label: "Molecular weight", value: product.molecularWeight }] : []),
    ...(product.physicalForm ? [{ label: "Physical form", value: product.physicalForm }] : []),
    ...(product.appearance ? [{ label: "Appearance", value: product.appearance }] : []),
    ...(product.odor ? [{ label: "Odour", value: product.odor }] : []),
    ...(product.typicalGrade
      ? [{ label: "Typical grade offered", value: `${product.typicalGrade} (indicative)` }]
      : [{ label: "Purity / assay", value: "Confirmed against your specification on enquiry" }]),
    ...(product.meltingPoint ? [{ label: "Melting point", value: product.meltingPoint }] : []),
    ...(product.boilingPoint ? [{ label: "Boiling point", value: product.boilingPoint }] : []),
    ...(product.density ? [{ label: "Density", value: product.density }] : []),
    ...(product.solubility ? [{ label: "Solubility", value: product.solubility }] : []),
  ]

  const hasSupplyDetails = Boolean(product.forms?.length || product.packaging?.length || product.solutionBases?.length)
  const overview = productOverview(product)
  const faqs = productFaqs(product)
  const sections = productSections(product)
  const relatedGuides = guidesForProduct(product)
  // Bands after the detail columns alternate paper / muted; optional bands shift the tones after them.
  const tones = ["paper", "muted"] as const
  let band = 0
  const sectionsTone = sections.length ? tones[band++ % 2] : "paper"
  const faqTone = faqs.length ? tones[band++ % 2] : "paper"
  const enquiryTone = tones[band++ % 2]
  const relatedTone = tones[band % 2]
  // Headline facts under the name: the product's own (e.g. metal content), else CAS, formula and form.
  type Highlight = { label: string; value: string; mono?: boolean; formula?: boolean }
  const defaultHighlights: Highlight[] = []
  if (product.casNumber) defaultHighlights.push({ label: "CAS number", value: product.casNumber, mono: true })
  if (product.molecularFormula) defaultHighlights.push({ label: "Formula", value: product.molecularFormula, formula: true })
  // Botanicals have no CAS or formula: their identity is the botanical name and the plant part traded.
  if (product.botanicalName) defaultHighlights.push({ label: "Botanical name", value: product.botanicalName })
  if (product.plantPart) defaultHighlights.push({ label: "Plant part", value: product.plantPart })
  if (defaultHighlights.length && product.physicalForm) defaultHighlights.push({ label: "Form", value: product.physicalForm })
  const highlights: Highlight[] = product.highlights ?? defaultHighlights

  return (
    <>
      <JsonLd data={productSchema(product)} />
      {faqs.length > 0 && <JsonLd data={faqSchema(faqs)} />}
      <Breadcrumbs
        trail={[
          { name: "Products", href: "/products" },
          { name: category.name, href: `/products/${category.slug}` },
          { name: product.name, href: `/products/${category.slug}/${product.slug}` },
        ]}
      />

      <article aria-labelledby="product-title">
      {/* Marks the page for the mobile sticky bar: product-specific Quote and WhatsApp. */}
      <div hidden data-enquiry-product={product.name} data-enquiry-message={enquiry} />
      <TrackViewItem slug={product.slug} name={product.name} category={category.name} />

      {/* ------------------------------ Overview --------------------------- */}
      <Section tone="paper" spacing="tight">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            {/* Text first: on phones the name, key facts and buttons sit above the fold (and the
                LCP is text); from lg the image moves back to the left column. */}
            <div className="lg:order-2">
              <Link
                href={`/products/${category.slug}`}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-accent hover:underline"
              >
                {category.name}
                {product.group ? ` · ${product.group}` : ""}
              </Link>

              <h1 id="product-title" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
                {product.name}
              </h1>

              <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{product.summary}</p>

              {product.hazard && (
                <p className="mt-4 flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm leading-relaxed">
                  <TriangleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
                  <span>
                    <span className="font-semibold">Hazard: </span>
                    {product.hazard}. Handled, packed and shipped under the agreed arrangements; SDS on request.
                  </span>
                </p>
              )}

              {highlights.length > 0 && (
                <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4 border-y border-border py-4">
                  {highlights.map((item) => (
                    <div key={item.label}>
                      <dt className="text-xs uppercase tracking-[0.12em] text-muted-foreground">{item.label}</dt>
                      <dd className={`mt-1 text-sm font-medium${item.mono ? " font-mono" : ""}`}>
                        {item.formula ? <MolecularFormula formula={item.value} /> : item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                <Button asChild size="lg">
                  <a href="#enquiry">Request Product Quote</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={whatsappLink(enquiry)} target="_blank" rel="noopener noreferrer">
                    <MessageCircle aria-hidden="true" className="h-4 w-4" />
                    WhatsApp
                  </a>
                </Button>
                <EmailEnquiryButton
                  subject={`Enquiry: ${product.name}`}
                  body={enquiry}
                  variant="ghost"
                  size="lg"
                />
              </div>

              <TrustPoints
                className="mt-5"
                documents={product.wasteStream ? "Assay report with every lot; SDS on request" : undefined}
              />

              {overview && <p className="mt-6 leading-relaxed text-muted-foreground">{overview}</p>}

              {product.wasteStream ? (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Sold to authorised recyclers only. Read the{" "}
                  <a href="#regulatory-shipping-notes" className="link-underline">
                    regulatory notes
                  </a>{" "}
                  before you enquire.
                </p>
              ) : (
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                  Supplied by {siteConfig.name} from Ahmedabad, India, for domestic delivery and{" "}
                  <Link href="/export" className="link-underline">
                    export
                  </Link>{" "}
                  on {siteConfig.incoterms} terms, with COA and SDS on request.
                </p>
              )}

              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                <Button asChild variant="outline" size="sm">
                  <a href={whatsappLink(specRequest)} target="_blank" rel="noopener noreferrer">
                    <FileText aria-hidden="true" className="h-3.5 w-3.5" />
                    {product.wasteStream ? <>Request assay report &amp; SDS</> : <>Request SDS &amp; COA</>}
                  </a>
                </Button>
                <a href={`tel:${siteConfig.contact.phonePrimary.e164}`} className="link-underline min-h-9">
                  <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                  Discuss bulk requirements
                </a>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Price, minimum order quantity, packing and lead time are confirmed per enquiry.
              </p>
            </div>

            {/* self-start: a long intro must not stretch the image panel into an empty block */}
            <figure className="self-start overflow-hidden rounded-lg border border-border bg-muted lg:order-1">
              <div className="relative aspect-[4/3]">
                <ProductImage product={product} priority sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, calc(100vw - 32px)" />
                {product.molecularFormula && (
                  <MolecularFormula
                    formula={product.molecularFormula}
                    className="absolute bottom-4 left-4 rounded-sm bg-background/90 px-2.5 py-1.5 text-sm font-semibold text-foreground shadow-sm"
                  />
                )}
                {product.casNumber && (
                  <span className="absolute bottom-4 right-4 rounded-sm bg-background/90 px-2.5 py-1.5 font-mono text-xs tabular-nums text-muted-foreground shadow-sm">
                    CAS {product.casNumber}
                  </span>
                )}
              </div>
              <MorePhotos product={product} />
              <figcaption className="border-t border-border bg-card px-4 py-2.5 text-[11px] leading-relaxed text-muted-foreground">
                <ImageCaption product={product} />
              </figcaption>
            </figure>
          </div>
        </Container>
      </Section>

      {/* -------------------------- Detail columns ------------------------- */}
      <Section tone="muted" spacing="tight">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight">Product information</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Only identifiers and properties we hold for this product are listed. Anything not shown here is
                confirmed against your enquiry rather than assumed.
              </p>

              {product.composition?.length ? (
                <KeyFactsTable product={product} />
              ) : (
                <dl className="mt-6 rounded-lg border border-border bg-card px-5">
                  {specs.map((spec) => (
                    <DataRow key={spec.label} label={spec.label} value={spec.value} />
                  ))}
                  <DataRow label="Final specification" value="Agreed against your requirement for each order" />
                  <DataRow
                    label="Packing"
                    value={product.packaging?.length ? "Standard sizes below; custom sizes on request" : "Confirmed on enquiry"}
                  />
                  <DataRow label="Origin" value="Confirmed on enquiry" />
                  {product.hsCode && <DataRow label="HS code" value={product.hsCode} />}
                  {product.unNumber && <DataRow label="UN number (transport)" value={product.unNumber} />}
                  <DataRow
                    label="Documentation"
                    value={product.documents ?? "COA and SDS on request; export documents prepared per shipment"}
                  />
                </dl>
              )}

              {hasSupplyDetails && (
                <div className="mt-8">
                  <h2 className="text-xl font-semibold tracking-tight">Forms &amp; packaging</h2>
                  {product.forms?.length ? (
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      Supplied as: <span className="font-medium text-foreground">{product.forms.join(" · ")}</span>
                    </p>
                  ) : null}
                  {product.packaging?.length ? (
                    <dl className="mt-4 rounded-lg border border-border bg-card px-5">
                      {product.packaging.map((pack) => (
                        <DataRow key={pack.form} label={pack.form} value={pack.sizes.join(" · ")} />
                      ))}
                      <DataRow label="Other sizes" value="Custom packaging on request" />
                    </dl>
                  ) : null}
                  {product.solutionBases?.length ? (
                    <div className="mt-4">
                      <h3 className="text-sm font-semibold">Solution bases</h3>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {product.solutionBases.map((base) => (
                          <li
                            key={base}
                            className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground"
                          >
                            {base}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        Concentration and specification are confirmed against your enquiry.
                      </p>
                    </div>
                  ) : null}
                </div>
              )}

              {product.storage && (
                <div className="mt-6 rounded-lg border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold">Storage &amp; handling</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.storage}</p>
                </div>
              )}

              {product.technicalNote && (
                <div className="mt-6 flex gap-3 rounded-lg border border-brass-500/35 bg-brass-100/45 p-5 dark:bg-secondary">
                  <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brass-700" />
                  <div>
                    <h3 className="text-sm font-semibold">General technical information</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.technicalNote}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-8">
              {structure && productImageFor(product.slug)?.kind !== "structure" && (
                <figure className="overflow-hidden rounded-lg border border-border bg-card">
                  <div
                    className="aspect-[4/3]"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${categoryPalette(product.category).from}, ${categoryPalette(product.category).to})`,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- static SVG drawing */}
                    <img
                      src={structure.src}
                      alt={`Chemical structure of ${product.name}${product.molecularFormula ? ` (${product.molecularFormula})` : ""}`}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain p-[7%]"
                    />
                  </div>
                  <figcaption className="border-t border-border px-4 py-2.5 text-xs text-muted-foreground">
                    <span className="font-semibold text-foreground">Chemical structure</span> · drawn from{" "}
                    <a
                      href={`https://pubchem.ncbi.nlm.nih.gov/compound/${structure.pubchemCid}`}
                      className="underline underline-offset-2 hover:text-foreground"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      PubChem CID {structure.pubchemCid}
                    </a>
                  </figcaption>
                </figure>
              )}

              <div>
                <h2 className="text-xl font-semibold tracking-tight">Applications</h2>
                <ul className="mt-4 space-y-2">
                  {product.applications.map((application) => (
                    <li key={application} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <span aria-hidden="true" className="mt-[0.5rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                      {application}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  Listed applications describe where this type of material is commonly used. Suitability for your
                  process should be confirmed against the specification agreed for your order.
                </p>
              </div>

              {product.synonyms && product.synonyms.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">Also known as</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {product.synonyms.map((synonym) => (
                      <li
                        key={synonym}
                        className="rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground"
                      >
                        {synonym}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {!product.wasteStream && (
                <div className="rounded-lg border border-border bg-card p-5">
                  <div className="flex items-start gap-3">
                    <Package aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <div>
                      <h2 className="text-sm font-semibold">Custom packaging &amp; private labelling</h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        Need a different pack size, or {product.name.toLowerCase()} under your own brand? We arrange
                        custom packaging and private labelling on request.
                      </p>
                      <Link href="/private-label" className="link-underline mt-2 text-sm">
                        Private labelling
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              )}

              {productIndustries.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">Industries served</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {productIndustries.map((industry) => (
                      <li key={industry.slug}>
                        <Link
                          href={industryHref(industry)}
                          className="inline-block rounded-full border border-border bg-card px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-forest-300 hover:text-primary"
                        >
                          {industry.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {relatedGuides.length > 0 && (
                <div>
                  <h2 className="text-xl font-semibold tracking-tight">Buyer guides</h2>
                  <ul className="mt-4 space-y-3">
                    {relatedGuides.map((guide) => (
                      <li key={guide.slug} className="flex items-start gap-2.5">
                        <BookOpen aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                        <Link href={`/guides/${guide.slug}`} className="text-sm leading-snug hover:text-primary hover:underline">
                          {guide.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>

          {/* Qualitative comparison tables (general facts, never grade figures) */}
          {product.comparisons?.map((table) => (
            <div key={table.caption} className="mt-12">
              <h2 className="text-xl font-semibold tracking-tight">{table.caption}</h2>
              <div className="mt-4 overflow-x-auto rounded-lg border border-border bg-card">
                <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
                  <thead>
                    <tr>
                      {table.columns.map((column, c) => (
                        <th key={c} scope="col" className="border-b border-border bg-muted px-4 py-3 font-semibold">
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row, r) => (
                      <tr key={r} className="even:bg-muted/40">
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row" className="border-t border-border px-4 py-3 align-top font-medium">
                              {cell}
                            </th>
                          ) : (
                            <td key={c} className="border-t border-border px-4 py-3 align-top text-muted-foreground">
                              {cell}
                            </td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </Container>
      </Section>

      {/* --------------------------- Long-form sections --------------------- */}
      {sections.length > 0 && (
        <Section tone={sectionsTone} spacing="tight">
          <Container>
            <div className="max-w-3xl space-y-12">
              {sections.map((section) => (
                <section key={section.heading} id={sectionId(section.heading)} className="scroll-mt-28">
                  <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i} className="mt-4 leading-relaxed text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-4 space-y-2">
                      {section.list.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 leading-relaxed text-muted-foreground">
                          <span aria-hidden="true" className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.links && (
                    <ul className="mt-5 flex flex-col gap-2.5">
                      {section.links.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href} className="link-underline text-sm">
                            {link.label}
                            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* -------------------------------- FAQs ----------------------------- */}
      {faqs.length > 0 && (
        <Section tone={faqTone} spacing="tight">
          <Container>
            <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{product.name}: buyer questions</h2>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Short answers to what buyers ask most often. Anything specific to your order is confirmed with the
                  quotation.
                </p>
              </div>
              <FaqList items={faqs} />
            </div>
          </Container>
        </Section>
      )}
      </article>

      {/* ------------------------------ Enquiry ---------------------------- */}
      <Section tone={enquiryTone} spacing="tight" id="enquiry">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Request a quote for {product.name}
              </h2>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                The form is pre-filled with this product. Add your quantity, required specification and destination and
                we will respond with availability and a quotation.
              </p>
              <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                <p>
                  Prefer to write directly?{" "}
                  <a
                    href={mailtoLink(`Enquiry: ${product.name}`, enquiry)}
                    className="link-underline text-sm"
                  >
                    {siteConfig.contact.email}
                  </a>
                </p>
                <p>
                  Or call{" "}
                  <a href={`tel:${siteConfig.contact.phonePrimary.e164}`} className="link-underline text-sm">
                    {siteConfig.contact.phonePrimary.display}
                  </a>
                </p>
              </div>
            </div>

            <QuoteForm defaultProduct={product.name} defaultMessage={enquiry} compact />
          </div>
        </Container>
      </Section>

      {/* ------------------------------ Related ---------------------------- */}
      {related.length > 0 && (
        <Section tone={relatedTone} spacing="tight">
          <Container>
            <div className="flex flex-wrap items-baseline justify-between gap-4">
              <h2 className="text-2xl font-semibold tracking-tight">Related products</h2>
              <Link href={`/products/${category.slug}`} className="link-underline text-sm">
                All {category.name.toLowerCase()}
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((item) => (
                <li key={item.slug} className="h-full">
                  <ProductCard product={item} />
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}
    </>
  )
}
