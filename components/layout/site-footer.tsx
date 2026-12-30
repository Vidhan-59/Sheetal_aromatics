import Link from "next/link"
import { Clock, Mail, MapPin, Phone } from "lucide-react"

import { Logo } from "@/components/brand/logo"
import { CookieSettingsButton } from "@/components/analytics/analytics"
import { Container } from "@/components/layout/layout-primitives"
import { BackToTopLink } from "@/components/layout/smooth-scroll"
import { addressLines, directionsLink, siteConfig, yearsOfExperience } from "@/lib/site-config"
import { productCategories } from "@/lib/catalogue"

const productLinks = [
  ...productCategories.map((category) => ({ href: `/products/${category.slug}`, label: category.name })),
  { href: "/products", label: "All Products" },
]

const companyLinks = [
  { href: "/about", label: "About Us" },
  { href: "/export", label: "Global Supply & Export" },
  { href: "/private-label", label: "Private Labelling" },
  { href: "/chemical-supplier-ahmedabad-gujarat", label: "Supplier in Ahmedabad & Gujarat" },
  { href: "/contact", label: "Contact" },
]

const buyerLinks = [
  { href: "/request-a-quote", label: "Request a Quote" },
  { href: "/industries", label: "Industries Served" },
  { href: "/guides", label: "Buyer Guides" },
  { href: "/faq", label: "Buyer FAQs" },
]

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/website-security", label: "Website Security" },
  { href: "/image-credits", label: "Image Credits" },
]

const facts = [
  { label: "Constitution", value: siteConfig.legalForm, ident: false },
  { label: "Partners", value: siteConfig.partners.map((p) => p.name).join(" · "), ident: false },
  ...siteConfig.registrations.map((reg) => ({ label: reg.label, value: reg.value, ident: true })),
]

const linkClass =
  "inline-block rounded-sm py-1.5 leading-5 text-forest-100/80 decoration-brass-400/70 underline-offset-4 transition-colors hover:text-white hover:underline"

const smallLinkClass = "inline-flex min-h-8 items-center rounded-sm transition-colors hover:text-white"

function FooterLinks({ title, links, className }: { title: string; links: { href: string; label: string }[]; className?: string }) {
  return (
    <nav aria-label={title} className={className}>
      <h2 className="font-display text-item font-semibold text-white">{title}</h2>
      <ul className="mt-3 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className={linkClass}>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export function SiteFooter() {
  return (
    // Bottom padding below lg: the last links must scroll clear of the fixed enquiry bar.
    <footer className="on-dark bg-forest-950 pb-[calc(4.5rem+env(safe-area-inset-bottom))] text-forest-100 lg:pb-0">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-12 py-14 lg:grid-cols-[1.45fr_1fr_1.05fr_1.15fr] lg:gap-x-10 lg:py-18">
        <div className="col-span-2 lg:col-span-1 lg:pr-4">
          <Logo size="md" inverted showTagline={false} />
          <p className="mt-5 max-w-md text-sm leading-relaxed text-forest-100/80">
            A {siteConfig.legalForm.toLowerCase()} based in Ahmedabad, Gujarat, supplying and exporting aromatic chemicals, essential
            oils, Ayurvedic products, metals, pharma intermediates, phase transfer catalysts, food &amp; pharma ingredients and
            specialty chemicals to B2B buyers in India and abroad since {siteConfig.establishedYear}, with custom
            manufacturing to a buyer&apos;s own specification.
          </p>

          <dl className="mt-6 grid max-w-md grid-cols-[auto_1fr] gap-x-5 gap-y-1.5 border-t border-white/12 pt-5 text-caption">
            {facts.map((fact) => (
              <div key={fact.label} className="contents">
                <dt className="text-forest-100/70">{fact.label}</dt>
                <dd className={fact.ident ? "ident" : undefined}>{fact.value}</dd>
              </div>
            ))}
          </dl>

          {siteConfig.social.length > 0 && (
            <ul aria-label="Company profiles" className="mt-5 flex flex-wrap gap-2">
              {siteConfig.social.map((profile) => (
                <li key={profile.href}>
                  <a
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    className="btn btn-outline-inverted btn-sm"
                  >
                    {siteConfig.name} on {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <FooterLinks title="Products" links={productLinks} />

        <div className="space-y-10">
          <FooterLinks title="Company" links={companyLinks} />
          <FooterLinks title="For buyers" links={buyerLinks} />
        </div>

        <div className="col-span-2 lg:col-span-1">
          <h2 className="font-display text-item font-semibold text-white">Contact</h2>
          <address className="mt-4 grid gap-5 text-sm not-italic text-forest-100/80 sm:grid-cols-2 lg:grid-cols-1">
            <div className="flex gap-3">
              <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brass-400" />
              <span>
                {addressLines.map((line) => (
                  <span key={line} className="block leading-relaxed">
                    {line}
                  </span>
                ))}
                <a href={directionsLink} target="_blank" rel="noopener noreferrer" className={`${linkClass} mt-1 font-medium text-white`}>
                  Get directions
                </a>
              </span>
            </div>
            <div className="space-y-4">
              <div className="flex gap-3">
                <Phone aria-hidden="true" className="mt-2 size-4 shrink-0 text-brass-400" />
                <span className="flex flex-col">
                  <a href={`tel:${siteConfig.contact.phonePrimary.e164}`} className={linkClass}>
                    {siteConfig.contact.phonePrimary.display}
                  </a>
                  <a href={`tel:${siteConfig.contact.phoneSecondary.e164}`} className={linkClass}>
                    {siteConfig.contact.phoneSecondary.display}
                  </a>
                </span>
              </div>
              <div className="flex gap-3">
                <Mail aria-hidden="true" className="mt-2 size-4 shrink-0 text-brass-400" />
                <a href={`mailto:${siteConfig.contact.email}`} className={linkClass}>
                  {siteConfig.contact.email}
                </a>
              </div>
              <div className="flex gap-3">
                <Clock aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-brass-400" />
                <span className="leading-relaxed">
                  {siteConfig.businessHours.summary}
                  <span className="block text-forest-100/70">{siteConfig.businessHours.closed}</span>
                </span>
              </div>
            </div>
          </address>
        </div>
      </Container>

      <div className="border-t border-white/12">
        <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-caption text-forest-100/70">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={smallLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <CookieSettingsButton className={smallLinkClass} />
            </li>
          </ul>
          <BackToTopLink className={`${smallLinkClass} gap-1.5 font-medium text-white`} />
          <p className="w-full">
            © {new Date().getFullYear()} {siteConfig.name}. All rights reserved. · {yearsOfExperience}+ years in the
            industry
          </p>
        </Container>
      </div>
    </footer>
  )
}
