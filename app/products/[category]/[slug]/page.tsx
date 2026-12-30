import type React from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, FileText, Info, Mail, Package, Phone, TriangleAlert } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Breadcrumbs } from "@/components/layout/breadcrumbs"
import { FaqList } from "@/components/sections/faq-list"
import { HexIcon } from "@/components/brand/hex-icon"
import { WhatsAppIcon } from "@/components/brand/whatsapp-icon"
import { Container, DataRow, ScrollTable, Section, SectionHeading } from "@/components/layout/layout-primitives"
import { MolecularFormula } from "@/components/product/product-visual"
import { ProductImage } from "@/components/product/product-image"
import { CasText } from "@/components/product/cas-text"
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
import { cn, headingId } from "@/lib/utils"

type Params = Promise<{ category: string; slug: string }>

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

  return (
    <ScrollTable label={`${product.name}: typical analysis and key facts`} className="mt-6">
      <table className="table-site">
        <caption className="px-4 py-3.5 text-left font-semibold sm:px-5">
          {product.name}: typical analysis and key facts
        </caption>
        <thead>
          <tr>
            <th scope="col">Parameter</th>
            <th scope="col">Typical value</th>
          </tr>
        </thead>
        <tbody>
          {product.composition?.map((row) => (
            <tr key={row.component}>
              <th scope="row">
                {row.component}
                {row.note && <span className="block text-caption font-normal text-muted-foreground">{row.note}</span>}
              </th>
              <td className="ident">{row.value}</td>
            </tr>
          ))}
          {facts.map(([label, value]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-border px-4 py-3 text-caption text-muted-foreground sm:px-5">
        Typical analysis; each lot is assayed.
      </p>
    </ScrollTable>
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
          className="tile-media relative block aspect-[4/3] overflow-hidden rounded-sm"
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
            className="absolute inset-0 size-full object-cover"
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
    ...(product.casNumber ? [{ label: "CAS number", value: <span className="ident">{product.casNumber}</span> }] : []),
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
  type Highlight = { label: string; value: string; mono?: boolean; formula?: boolean; latin?: boolean }
  const defaultHighlights: Highlight[] = []
  if (product.casNumber) defaultHighlights.push({ label: "CAS number", value: product.casNumber, mono: true })
  if (product.molecularFormula) defaultHighlights.push({ label: "Formula", value: product.molecularFormula, formula: true })
  // Botanicals have no CAS or formula: their identity is the botanical name and the plant part traded.
  if (product.botanicalName) defaultHighlights.push({ label: "Botanical name", value: product.botanicalName, latin: true })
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
      <Section spacing="tight">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            {/* Text first: on phones the name, key facts and buttons sit above the fold (and the
                LCP is text); from lg the image moves back to the left column. */}
            <div className="lg:order-2">
              <Link href={`/products/${category.slug}`} className="link-underline text-caption">
                {category.name}
                {product.group ? ` · ${product.group}` : ""}
              </Link>

              <h1 id="product-title" className="mt-2.5 text-heading font-semibold sm:text-[2.5rem]">
                {product.name}
              </h1>
              <p className="mt-3 text-lead text-muted-foreground">{product.summary}</p>

              {highlights.length > 0 && (
                <dl className="mt-6 grid grid-cols-2 border-y border-border sm:flex sm:flex-wrap">
                  {highlights.map((item) => (
                    <div
                      key={item.label}
                      className="py-3.5 pr-4 sm:flex-1 sm:basis-32 sm:border-l sm:border-border sm:pl-5 sm:first:border-l-0 sm:first:pl-0"
                    >
                      <dt className="text-caption text-muted-foreground">{item.label}</dt>
                      <dd className={cn("mt-0.5 font-semibold", item.mono && "ident", item.latin && "italic")}>
                        {item.formula ? <MolecularFormula formula={item.value} /> : item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              {product.hazard && (
                <p className="mt-5 flex items-start gap-2.5 rounded-md border border-destructive/25 bg-destructive/5 px-4 py-3 text-sm leading-relaxed">
                  <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-destructive" />
                  <span>
                    <span className="font-semibold">Hazard: </span>
                    {product.hazard}. Handled, packed and shipped under the agreed arrangements; SDS on request.
                  </span>
                </p>
              )}

              <div className="mt-6 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                <Button asChild size="lg" className="col-span-2">
                  <a href="#enquiry">
                    Request Product Quote
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href={whatsappLink(enquiry)} target="_blank" rel="noopener noreferrer">
                    <WhatsAppIcon />
                    WhatsApp
                  </a>
                </Button>
                <EmailEnquiryButton
                  subject={`Enquiry: ${product.name}`}
                  body={enquiry}
                  className="w-full sm:w-auto"
                />
              </div>

              <TrustPoints
                className="mt-6"
                documents={product.wasteStream ? "Assay report with every lot; SDS on request" : undefined}
              />

              <div className="mt-6 space-y-4 border-t border-border pt-6 text-muted-foreground">
                {overview && (
                  <p className="leading-relaxed">
                    <CasText>{overview}</CasText>
                  </p>
                )}
                {product.wasteStream ? (
                  <p className="text-body">
                    Sold to authorised recyclers only. Read the{" "}
                    <a href="#regulatory-shipping-notes" className="link-underline inline">
                      regulatory notes
                    </a>{" "}
                    before you enquire.
                  </p>
                ) : (
                  <p className="text-body">
                    Supplied by {siteConfig.name} from Ahmedabad, India, for domestic delivery and{" "}
                    <Link href="/export" className="link-underline inline">
                      export
                    </Link>{" "}
                    on {siteConfig.incoterms} terms, with COA and SDS on request. Price, minimum order quantity, packing
                    and lead time are confirmed per enquiry.
                  </p>
                )}
                {product.wasteStream && (
                  <p className="text-body">Price, minimum order quantity, packing and lead time are confirmed per enquiry.</p>
                )}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                <Button asChild variant="secondary" size="sm">
                  <a href={whatsappLink(specRequest)} target="_blank" rel="noopener noreferrer">
                    <FileText aria-hidden="true" />
                    {product.wasteStream ? <>Request assay report &amp; SDS</> : <>Request SDS &amp; COA</>}
                  </a>
                </Button>
                <a href={`tel:${siteConfig.contact.phonePrimary.e164}`} className="link-underline min-h-9">
                  <Phone aria-hidden="true" className="size-4" />
                  Discuss bulk requirements
                </a>
              </div>
            </div>

            {/* self-start: a long intro must not stretch the image panel into an empty block */}
            <figure className="surface self-start overflow-hidden lg:sticky lg:top-[calc(var(--header-h)+1.5rem)] lg:order-1">
              <div className="aspect-[4/3] bg-muted">
                <ProductImage product={product} priority sizes="(min-width: 1280px) 600px, (min-width: 1024px) 48vw, calc(100vw - 32px)" />
              </div>
              <MorePhotos product={product} />
              <figcaption className="border-t border-border px-4 py-3 text-xs leading-relaxed text-muted-foreground sm:px-5">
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
              <h2 className="text-heading font-semibold">Product information</h2>
              <p className="mt-3 max-w-2xl text-body text-muted-foreground">
                Only identifiers and properties we hold for this product are listed. Anything not shown here is
                confirmed against your enquiry rather than assumed.
              </p>

              {product.composition?.length ? (
                <KeyFactsTable product={product} />
              ) : (
                <dl className="surface mt-6 px-5 py-1 sm:px-6">
                  {specs.map((spec) => (
                    <DataRow key={spec.label} label={spec.label} value={spec.value} />
                  ))}
                  <DataRow label="Final specification" value="Agreed against your requirement for each order" />
                  <DataRow
                    label="Packing"
                    value={product.packaging?.length ? "Standard sizes below; custom sizes on request" : "Confirmed on enquiry"}
                  />
                  <DataRow label="Origin" value="Confirmed on enquiry" />
                  {product.hsCode && <DataRow label="HS code" value={<span className="ident">{product.hsCode}</span>} />}
                  {product.unNumber && (
                    <DataRow label="UN number (transport)" value={<span className="ident">{product.unNumber}</span>} />
                  )}
                  <DataRow
                    label="Documentation"
                    value={product.documents ?? "COA and SDS on request; export documents prepared per shipment"}
                  />
                </dl>
              )}

              {hasSupplyDetails && (
                <div className="mt-10">
                  <h2 className="text-subheading font-semibold">Forms &amp; packaging</h2>
                  {product.forms?.length ? (
                    <p className="mt-3 text-body text-muted-foreground">
                      Supplied as: <span className="font-medium text-foreground">{product.forms.join(" · ")}</span>
                    </p>
                  ) : null}
                  {product.packaging?.length ? (
                    <dl className="surface mt-4 px-5 py-1 sm:px-6">
                      {product.packaging.map((pack) => (
                        <DataRow key={pack.form} label={pack.form} value={pack.sizes.join(" · ")} />
                      ))}
                      <DataRow label="Other sizes" value="Custom packaging on request" />
                    </dl>
                  ) : null}
                  {product.solutionBases?.length ? (
                    <div className="mt-5">
                      <h3 className="text-item font-semibold">Solution bases</h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {product.solutionBases.map((base) => (
                          <li key={base} className="tag">
                            {base}
                          </li>
                        ))}
                      </ul>
                      <p className="mt-3 text-caption text-muted-foreground">
                        Concentration and specification are confirmed against your enquiry.
                      </p>
                    </div>
                  ) : null}
                </div>
              )}

              {product.storage && (
                <div className="surface mt-6 p-5 sm:p-6">
                  <h3 className="text-item font-semibold">Storage &amp; handling</h3>
                  <p className="mt-2 text-body text-muted-foreground">{product.storage}</p>
                </div>
              )}

              {product.technicalNote && (
                <div className="mt-6 flex gap-3.5 rounded-lg border border-brass-500/30 bg-brass-100/50 p-5 sm:p-6">
                  <Info aria-hidden="true" className="mt-1 size-4 shrink-0 text-brass-700" />
                  <div>
                    <h3 className="text-item font-semibold">General technical information</h3>
                    <p className="mt-2 text-body text-muted-foreground">{product.technicalNote}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-10">
              {structure && productImageFor(product.slug)?.kind !== "structure" && (
                <figure className="surface overflow-hidden">
                  <div
                    className="aspect-[16/10]"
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
                      className="size-full object-contain p-[6%]"
                    />
                  </div>
                  <figcaption className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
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
                <h2 className="text-subheading font-semibold">Applications</h2>
                <ul className="dot-list mt-4 text-body text-muted-foreground">
                  {product.applications.map((application) => (
                    <li key={application}>{application}</li>
                  ))}
                </ul>
                <p className="mt-4 text-caption text-muted-foreground">
                  Listed applications describe where this type of material is commonly used. Suitability for your
                  process should be confirmed against the specification agreed for your order.
                </p>
              </div>

              {product.synonyms && product.synonyms.length > 0 && (
                <div>
                  <h2 className="text-subheading font-semibold">Also known as</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {product.synonyms.map((synonym) => (
                      <li key={synonym} className="tag">
                        {synonym}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {!product.wasteStream && (
                <div className="surface flex items-start gap-4 p-5 sm:p-6">
                  <HexIcon icon={Package} />
                  <div>
                    <h2 className="text-item font-semibold">Custom packaging &amp; private labelling</h2>
                    <p className="mt-1.5 text-body text-muted-foreground">
                      Need a different pack size, or {product.name.toLowerCase()} under your own brand? We arrange
                      custom packaging and private labelling on request.
                    </p>
                    <Link href="/private-label" className="link-underline mt-3 text-sm">
                      Private labelling
                      <ArrowRight aria-hidden="true" className="size-3.5" />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </div>

          {(productIndustries.length > 0 || relatedGuides.length > 0) && (
            <div className="mt-12 grid gap-10 border-t border-line-strong pt-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
              {relatedGuides.length > 0 && (
                <div>
                  <h2 className="text-subheading font-semibold">Buyer guides</h2>
                  <ul className="mt-3 divide-y divide-border">
                    {relatedGuides.map((guide) => (
                      <li key={guide.slug}>
                        <Link href={`/guides/${guide.slug}`} className="tile-row flex items-start gap-3 py-3 text-body leading-snug">
                          <span className="tile-title flex-1 font-medium">
                            <CasText>{guide.title}</CasText>
                          </span>
                          <span aria-hidden="true" className="arrow mt-0.5 text-primary" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {productIndustries.length > 0 && (
                <div>
                  <h2 className="text-subheading font-semibold">Industries served</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {productIndustries.map((industry) => (
                      <li key={industry.slug}>
                        <Link href={industryHref(industry)} className="tag">
                          {industry.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Qualitative comparison tables (general facts, never grade figures) */}
          {product.comparisons?.map((table) => (
            <div key={table.caption} className="mt-12">
              <h2 className="text-subheading font-semibold">{table.caption}</h2>
              <ScrollTable label={table.caption} className="mt-4">
                <table className="table-site min-w-[40rem]">
                  <thead>
                    <tr>
                      {table.columns.map((column, c) => (
                        <th key={c} scope="col">
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row">
                              {cell}
                            </th>
                          ) : (
                            <td key={c}>{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ScrollTable>
            </div>
          ))}
        </Container>
      </Section>

      {/* --------------------------- Long-form sections --------------------- */}
      {sections.length > 0 && (
        <Section tone={sectionsTone} spacing="tight">
          <Container>
            <div className="prose-site max-w-3xl space-y-12">
              {sections.map((section) => (
                <section key={section.heading} id={headingId(section.heading)}>
                  <h2>{section.heading}</h2>
                  {section.paragraphs.map((paragraph, i) => (
                    <p key={i} className="mt-4">
                      <CasText>{paragraph}</CasText>
                    </p>
                  ))}
                  {section.list && (
                    <ul className="dot-list mt-4 list-none pl-0">
                      {section.list.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                  {section.links && (
                    <ul className="mt-5 flex list-none flex-col gap-1 pl-0">
                      {section.links.map((link) => (
                        <li key={link.href}>
                          <Link href={link.href}>{link.label}</Link>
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
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
              <SectionHeading
                title={`${product.name}: buyer questions`}
                description="Short answers to what buyers ask most often. Anything specific to your order is confirmed with the quotation."
              />
              <FaqList items={faqs} />
            </div>
          </Container>
        </Section>
      )}
      </article>

      {/* ------------------------------ Enquiry ---------------------------- */}
      <Section tone={enquiryTone} spacing="tight" id="enquiry">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+2rem)] lg:self-start">
              <SectionHeading
                title={`Request a quote for ${product.name}`}
                description="The form is pre-filled with this product. Add your quantity, required specification and destination and we will respond with availability and a quotation."
              />
              <ul className="mt-6 space-y-1 text-body">
                <li>
                  <a href={mailtoLink(`Enquiry: ${product.name}`, enquiry)} className="link-underline min-h-8">
                    <Mail aria-hidden="true" className="size-4" />
                    {siteConfig.contact.email}
                  </a>
                </li>
                <li>
                  <a href={`tel:${siteConfig.contact.phonePrimary.e164}`} className="link-underline min-h-8">
                    <Phone aria-hidden="true" className="size-4" />
                    {siteConfig.contact.phonePrimary.display}
                  </a>
                </li>
              </ul>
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
              <h2 className="text-heading font-semibold">Related products</h2>
              <Link href={`/products/${category.slug}`} className="link-underline">
                All {category.name.toLowerCase()}
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
              {related.map((item) => (
                <li key={item.slug}>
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
