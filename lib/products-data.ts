/**
 * Product catalogue.
 *
 * Data-driven so new products can be added by appending one object — routes,
 * sitemap entries, search, filters, breadcrumbs and metadata all derive from
 * this file.
 *
 * Accuracy rules applied throughout:
 *  - `casNumber`, `molecularFormula` and `molecularWeight` are public,
 *    verifiable chemical identifiers, not company claims.
 *  - `typicalGrade` carries forward the grade wording the business already
 *    published. It is rendered as indicative, with final specification
 *    confirmed per order.
 *  - No price, MOQ, stock, packaging, certification or origin is asserted
 *    anywhere. Those fields exist in the UI as "confirmed on enquiry".
 *  - `technicalNote` is general, published chemistry/industry context about
 *    the substance — it is labelled as such in the UI and is never presented
 *    as a statement about Sheetal Aromatics' own material.
 */

import { matchScore, searchTerms } from "@/lib/search"

export type CategorySlug =
  | "aromatic-chemicals"
  | "essential-oils"
  | "ayurvedic-products"
  | "metals"
  | "pharma-intermediates"
  | "phase-transfer-catalysts"
  | "food-pharma-ingredients"
  | "specialty-chemicals"

export type VisualForm =
  | "liquid"
  | "crystal"
  | "powder"
  | "solid"
  | "oil"
  | "metal"
  /* Botanical raw-material forms — chosen to match the part of the plant
     actually traded, so a root does not get drawn as a leaf. */
  | "root"
  | "fruit"
  | "spiky-fruit"
  | "seed"
  | "leaf"
  | "rhizome"
  | "pod"
  | "resin"
  | "botanical"

export interface ProductCategory {
  slug: CategorySlug
  name: string
  /** One-line positioning used on cards and in the mega menu. */
  tagline: string
  /** Card / meta description length. */
  description: string
  /** Full intro paragraph on the category page. */
  intro: string
  /** Optional sub-grouping shown as filter chips on the category page. */
  groups?: string[]
  /** Slug of the product whose image represents the category on tiles. Defaults to the first product. */
  cover?: string
  seo: { title: string; description: string }
}

export interface Product {
  slug: string
  name: string
  category: CategorySlug
  /** Sub-group within a category (currently used by Ayurvedic Products). */
  group?: string
  /** Short line used on cards and in search results. */
  summary: string
  /** Longer overview paragraph on the product page. */
  overview?: string

  casNumber?: string
  molecularFormula?: string
  molecularWeight?: string
  typicalGrade?: string
  physicalForm?: string

  appearance?: string
  odor?: string
  boilingPoint?: string
  meltingPoint?: string
  density?: string
  solubility?: string
  storage?: string

  /** Overrides the motif inferred from category and physical form. */
  visual?: VisualForm
  /** Material colour used by the product illustration, where it is characteristic. */
  tone?: string

  synonyms?: string[]
  applications: string[]
  keywords: string[]
  /** Forms the product is supplied in, as confirmed by the company, e.g. powder, granules, solution. */
  forms?: string[]
  /** Standard pack sizes per form, as confirmed by the company. */
  packaging?: { form: string; sizes: string[] }[]
  /** Carrier bases a solution form is supplied in. */
  solutionBases?: string[]
  /** Buyer questions answered on the product page (and in its FAQPage schema). Facts only. */
  faqs?: { question: string; answer: string }[]
  /** General published context about the substance, clearly labelled in the UI. */
  technicalNote?: string
  /** Overrides the generated meta description when a hand-written one reads better. */
  seo?: { title?: string; description?: string }
  /**
   * True only for products the firm manufactures itself (custom manufacturing).
   * Traded products leave this unset, so structured data never claims manufacture.
   */
  madeInHouse?: boolean
  /** PubChem compound ID, for products without a structure drawing (e.g. elements). */
  pubchemCid?: number
  /**
   * Harmonised System code used on the company's own shipping bills. Owner-supplied
   * only — never guessed. Shown on the page, in llms-full.txt and in structured data.
   */
  hsCode?: string
  /** UN dangerous-goods number, where the product is classed as dangerous for transport. */
  unNumber?: string
  /**
   * One-line hazard summary for cards and the product page, from verified data
   * only: the ECHA classification (via PubChem) and the UN number on record.
   */
  hazard?: string
  /** Further registry identifiers (alternative CAS, EC number), shown in structured data. */
  altIdentifiers?: { propertyID: string; value: string }[]
  /** Verified entity pages for the substance (Wikidata, Wikipedia), for structured data. */
  sameAs?: string[]
  /** Qualitative comparison tables on the product page (general facts, never grade figures). */
  comparisons?: { caption: string; columns: string[]; rows: string[][] }[]

  /**
   * Unpublished. The page builds and can be reviewed at its URL, but it is
   * noindex and left out of every listing, count, search, the sitemap and
   * llms.txt. Delete the flag to publish.
   */
  draft?: boolean
  /** Date (YYYY-MM-DD) the page last changed materially: sitemap lastmod and ItemPage dateModified. */
  updated?: string
  /** A mixture or waste stream with no single CAS number; shown as "Not applicable (mixture)". */
  mixture?: boolean
  /** Owner-supplied typical analysis, shown as a table and in structured data. */
  composition?: { component: string; value: string; note?: string }[]
  /** Headline facts shown under the product name instead of CAS / formula (e.g. metal content). */
  highlights?: { label: string; value: string }[]
  /** Qualifies `hsCode`, e.g. "commonly declared; final classification confirmed per shipment". */
  hsCodeNote?: string
  /** Regulatory classifications listed with the key facts, e.g. the Basel Convention entry. */
  regulatory?: { label: string; value: string }[]
  /** Documents offered, where they differ from the standard "COA and SDS on request". */
  documents?: string
  /** WhatsApp and form wording, where a product-specific message works better than the standard one. */
  enquiryMessage?: string
  /**
   * A regulated secondary raw material (spent catalyst, residue) sold only to
   * authorised recyclers. Swaps out the generic export-terms line, the
   * private-label box and the "can you export it?" answer, none of which hold
   * unconditionally for a waste stream.
   */
  wasteStream?: boolean
}

/* ------------------------------------------------------------------------ */
/* Categories                                                                */
/* ------------------------------------------------------------------------ */

export const productCategories: ProductCategory[] = [
  {
    slug: "aromatic-chemicals",
    cover: "menthol",
    name: "Aromatic Chemicals",
    tagline: "Esters, alcohols and specialty aroma ingredients",
    description:
      "Benzyl esters, aromatic alcohols, salicylates and specialty aroma ingredients for fragrance, flavour, cosmetic and industrial formulations.",
    intro:
      "Our aromatic chemicals range covers the benzyl and isoamyl ester family, aromatic alcohols, salicylates and specialty crystals used across fragrance houses, flavour compounders, cosmetic manufacturers and industrial formulators. Each enquiry is handled against your own specification sheet — share the grade, purity and packaging you work to and we will respond with availability and a quotation.",
    seo: {
      title: "Aromatic Chemicals Supplier & Exporter, India",
      description:
        "Benzyl acetate, benzyl alcohol, benzyl benzoate, isoamyl acetate, methyl salicylate, menthol and more, from Ahmedabad, India. Request a quotation.",
    },
  },
  {
    slug: "essential-oils",
    cover: "clove-oil",
    name: "Essential Oils",
    tagline: "Steam-distilled oils and isolated aroma compounds",
    description:
      "Steam-distilled essential oils and isolated aroma compounds including lemongrass, eucalyptus, clove, peppermint, eugenol and anethole.",
    intro:
      "We supply steam-distilled essential oils alongside the isolated aroma compounds derived from them, such as eugenol, methyl eugenol and anethole. Oils are sourced against the constituent profile our customers work to; specification sheets and sampling arrangements are discussed at enquiry stage.",
    seo: {
      title: "Essential Oils Supplier & Exporter, India",
      description:
        "Lemongrass, eucalyptus, clove, peppermint, patchouli, sandalwood oils plus eugenol and anethole, from Ahmedabad, India. Request a quotation.",
    },
  },
  {
    slug: "ayurvedic-products",
    cover: "ashwagandha",
    name: "Ayurvedic Products",
    tagline: "Herbs, raw materials and milled powders",
    description:
      "Ayurvedic herbs, seeds and raw materials plus finely milled powders including Ashwagandha, Amla, Triphala, Neem, Tulsi and Moringa.",
    intro:
      "Our Ayurvedic range covers both whole herbs and raw materials and the milled powders produced from them. Buyers working to a mesh size, assay marker or moisture limit should share those requirements with the enquiry so the material can be sourced and quoted against the correct specification.",
    groups: ["Herbs & Raw Materials", "Powders"],
    seo: {
      title: "Ayurvedic Raw Material Exporter, India",
      description:
        "Ashwagandha, Amla, Harad, Baheda, Shatavari, Triphala, Neem, Tulsi, Moringa and more, as herbs or milled powders. Ahmedabad, India.",
    },
  },
  {
    slug: "metals",
    cover: "selenium-metal-powder",
    name: "Metals",
    tagline: "High-purity elements and nickel-bearing spent catalyst",
    description:
      "High-purity selenium, iodine and sodium metal for industry, laboratories and synthesis, plus nickel spent catalyst for nickel recyclers and refiners.",
    intro:
      "We handle high-purity elemental materials used in industrial processing, electronics, laboratory work and chemical synthesis: selenium metal powder for glass and electronics, resublimed iodine for pharmaceutical and antiseptic manufacture, and sodium metal as a reducing agent. The range also includes nickel spent catalyst, a secondary raw material sold to authorised recyclers and refiners for nickel recovery, with an assay report for every lot. Several items here are reactive, toxic or regulated, so handling, packing, documents and transport are agreed before despatch. Please state the grade, quantity, destination and end use with your enquiry.",
    seo: {
      title: "Metals & Nickel Spent Catalyst Supplier, India",
      description:
        "Selenium powder, iodine, sodium metal and nickel spent catalyst (27.33% Ni) for industry, synthesis and metal recovery. Ahmedabad, India. Request a quote.",
    },
  },
  {
    slug: "pharma-intermediates",
    cover: "2-mercapto-5-methoxybenzimidazole",
    name: "Pharma Intermediates",
    tagline: "Building blocks for pharmaceutical synthesis",
    description:
      "Benzimidazole, diphenyl and related intermediates supplied as building blocks for pharmaceutical and fine chemical synthesis.",
    intro:
      "Our pharma intermediates range supports customers manufacturing active ingredients and fine chemicals. Enquiries are handled against your specification — share the assay, impurity limits and documentation you require and we will confirm what can be supplied and quote accordingly.",
    seo: {
      title: "Pharma Intermediates Supplier & Exporter",
      description:
        "2-Mercapto-5-methoxybenzimidazole, diphenyl acetonitrile, diphenyl acetic acid and related building blocks. Ahmedabad, India — request a quotation.",
    },
  },
  {
    slug: "phase-transfer-catalysts",
    cover: "benzyl-triphenyl-phosphonium-chloride",
    name: "Phase Transfer Catalysts",
    tagline: "Quaternary ammonium and phosphonium salts",
    description:
      "Quaternary ammonium and phosphonium salts including TEBAC, TBAB, TBAF, TBAI, and triphenyl phosphonium salts for synthesis and polymer work.",
    intro:
      "Our phase transfer catalyst range covers the quaternary ammonium and phosphonium salts used to carry reactants between aqueous and organic phases — in alkylation, substitution and condensation chemistry for pharmaceutical, agrochemical and fine chemical manufacture — along with triphenyl phosphonium salts used as Wittig reagent precursors and curing accelerators. Share the assay, moisture limit and packing you work to and we will respond with availability and a quotation.",
    seo: {
      title: "Phase Transfer Catalysts Supplier, India",
      description:
        "TEBAC, TBAB, TBAF, TBAI, TBAHS and triphenyl phosphonium salts for alkylation, Wittig and polymer chemistry. Supplier and exporter in Ahmedabad, India.",
    },
  },
  {
    slug: "food-pharma-ingredients",
    name: "Food & Pharma Ingredients",
    cover: "sodium-benzoate",
    tagline: "Preservatives, humectants and excipients",
    description:
      "Food preservatives and pharmaceutical raw materials including sodium benzoate, potassium sorbate, calcium propionate and sorbitol 70% solution.",
    intro:
      "Our food and pharma ingredients range covers the preservatives, humectants and excipients used by food and beverage manufacturers, bakeries, pharmaceutical formulators and personal-care brands — sodium benzoate, potassium sorbate, calcium propionate and sorbitol 70% solution. Food- and pharma-grade use is governed by the regulations of the destination market, so please state the grade, pharmacopoeia or food-standard reference and documentation you require with the enquiry.",
    seo: {
      title: "Food & Pharma Ingredients Exporter, India",
      description:
        "Sodium benzoate, potassium sorbate, calcium propionate and sorbitol 70% solution for food, pharma and personal care. Supplier in Ahmedabad, India.",
    },
  },
  {
    slug: "specialty-chemicals",
    name: "Specialty Chemicals",
    cover: "denatonium-benzoate",
    tagline: "Bittering agents, adsorbents and performance additives",
    description:
      "Specialty materials that do one job well: denatonium benzoate, the bittering agent that discourages accidental ingestion, and activated carbon for purification and decolourisation.",
    intro:
      "Our specialty chemicals range covers materials that do one specific job in a process or formulation. Denatonium benzoate is the bittering agent added to antifreeze, solvent-based household products, denatured alcohol and nail-biting deterrents to discourage accidental ingestion; we supply it as powder, granules and ready-to-use solutions. Activated carbon is the porous adsorbent used to purify water, decolourise liquids and clean gases, traded in powdered, granular and pelletised grades. Tell us the grade, form, specification and documents you need, and we will confirm availability and quote.",
    seo: {
      title: "Specialty Chemicals Supplier & Exporter, India",
      description:
        "Denatonium benzoate and activated carbon (powdered, granular, pellet) for industrial and consumer use. Supplier and exporter from Ahmedabad, India.",
    },
  },
]

/* ------------------------------------------------------------------------ */
/* Products                                                                  */
/* ------------------------------------------------------------------------ */

const catalogue: Product[] = [
  /* ---------------------------- Aromatic Chemicals ---------------------- */
  {
    slug: "benzyl-acetate",
    name: "Benzyl Acetate",
    category: "aromatic-chemicals",
    summary: "Aromatic ester with a sweet, jasmine-like floral character, widely used in perfumery and flavours.",
    overview:
      "Benzyl acetate is one of the most widely used floral esters in fragrance compounding, valued for its clean jasmine character and good stability in soap and detergent bases. It is also used as a flavour ingredient and as a solvent for cellulose derivatives.",
    casNumber: "140-11-4",
    molecularFormula: "C9H10O2",
    molecularWeight: "150.17 g/mol",
    typicalGrade: "99%+",
    physicalForm: "Liquid",
    appearance: "Clear colourless liquid",
    odor: "Sweet floral, jasmine-like",
    boilingPoint: "213 °C",
    density: "1.055 g/cm³ at 20 °C",
    synonyms: ["Benzyl ethanoate", "Acetic acid benzyl ester"],
    applications: ["Perfumery", "Flavours", "Cosmetics", "Soaps & Detergents", "Solvent"],
    keywords: ["benzyl", "acetate", "ester", "fragrance", "floral", "jasmine", "sweet"],
  },
  {
    slug: "benzyl-alcohol",
    name: "Benzyl Alcohol",
    category: "aromatic-chemicals",
    summary: "Versatile aromatic alcohol used as a solvent, preservative and fragrance ingredient.",
    overview:
      "Benzyl alcohol is a general-purpose aromatic alcohol used as a solvent for resins and inks, a carrier and preservative in personal care formulations, and a fixative in fragrance compounding. Its low volatility and mild odour make it useful across a wide range of formulation work.",
    casNumber: "100-51-6",
    molecularFormula: "C7H8O",
    molecularWeight: "108.14 g/mol",
    typicalGrade: "99.5%+",
    physicalForm: "Liquid",
    appearance: "Clear colourless liquid",
    odor: "Faint sweet, slightly aromatic",
    boilingPoint: "205.3 °C",
    synonyms: ["Phenylmethanol", "Phenylcarbinol", "Benzenemethanol"],
    applications: ["Solvent", "Preservative", "Fragrance", "Pharmaceutical Formulation", "Inks & Coatings"],
    keywords: ["benzyl", "alcohol", "solvent", "preservative", "phenylmethanol"],
    forms: ["Liquid"],
    faqs: [
      {
        question: "What is benzyl alcohol used for?",
        answer:
          "Benzyl alcohol is used as a solvent for inks, paints, resins and coatings; as a preservative in cosmetics and some pharmaceutical formulations; and as a solvent and fixative in fragrance compounding.",
      },
      {
        question: "What is the CAS number of benzyl alcohol?",
        answer:
          "The CAS number of benzyl alcohol is 100-51-6. Its molecular formula is C7H8O and its molecular weight is 108.14 g/mol.",
      },
      {
        question: "What grade of benzyl alcohol do you supply?",
        answer:
          "Our typical grade is 99.5% or higher. If you work to a pharmacopoeia (IP, BP, USP or EP) or a specific assay, name it in your enquiry and we will confirm what can be supplied against it.",
      },
      {
        question: "Can benzyl alcohol be supplied in our own pack size or brand?",
        answer:
          "Pack size is confirmed per enquiry, and custom packaging and private labelling are available on request. Tell us the quantity and packaging you need.",
      },
    ],
  },
  {
    slug: "benzyl-benzoate",
    name: "Benzyl Benzoate",
    category: "aromatic-chemicals",
    summary: "Aromatic ester used as a fixative in perfumery and as a solvent and carrier.",
    overview:
      "Benzyl benzoate is a heavy, low-volatility ester used as a fixative and diluent in fragrance compounding and as a solvent for other aroma materials. It is also long established as a topical pharmaceutical ingredient.",
    casNumber: "120-51-4",
    molecularFormula: "C14H12O2",
    molecularWeight: "212.24 g/mol",
    typicalGrade: "99%+",
    physicalForm: "Liquid",
    synonyms: ["Benzoic acid benzyl ester"],
    applications: ["Perfumery Fixative", "Solvent", "Pharmaceutical", "Cosmetics"],
    keywords: ["benzyl", "benzoate", "ester", "solvent", "fixative", "fragrance"],
  },
  {
    slug: "benzyl-propionate",
    name: "Benzyl Propionate",
    category: "aromatic-chemicals",
    summary: "Aromatic ester with a sweet, fruity-floral character close to benzyl acetate.",
    casNumber: "122-63-4",
    molecularFormula: "C10H12O2",
    typicalGrade: "98%+",
    physicalForm: "Liquid",
    applications: ["Perfumery", "Flavours", "Cosmetics"],
    keywords: ["benzyl", "propionate", "fruity", "honey", "sweet", "ester"],
  },
  {
    slug: "benzyl-butyrate",
    name: "Benzyl Butyrate",
    category: "aromatic-chemicals",
    summary: "Fruity aromatic ester with a plum-like character used in flavour and fragrance work.",
    casNumber: "103-37-7",
    molecularFormula: "C11H14O2",
    typicalGrade: "98%+",
    physicalForm: "Liquid",
    applications: ["Perfumery", "Flavours", "Food Industry"],
    keywords: ["benzyl", "butyrate", "fruity", "plum", "ester"],
  },
  {
    slug: "phenyl-ethyl-isobutyrate",
    name: "Phenyl Ethyl Isobutyrate",
    category: "aromatic-chemicals",
    summary: "Rose-toned aromatic ester used in fine fragrance compounding.",
    casNumber: "103-48-0",
    molecularFormula: "C12H16O2",
    typicalGrade: "98%+",
    physicalForm: "Liquid",
    applications: ["Perfumery", "Fine Fragrance", "Cosmetics"],
    keywords: ["phenyl", "ethyl", "isobutyrate", "rose", "floral"],
  },
  {
    slug: "phenoxy-ethyl-isobutyrate",
    name: "Phenoxy Ethyl Isobutyrate",
    category: "aromatic-chemicals",
    summary: "Honey-rose aromatic ester with good tenacity for perfumery applications.",
    casNumber: "103-60-6",
    molecularFormula: "C12H16O3",
    typicalGrade: "98%+",
    physicalForm: "Liquid",
    applications: ["Perfumery", "Fragrance Compounding", "Cosmetics"],
    keywords: ["phenoxy", "ethyl", "isobutyrate", "honey", "rose"],
  },
  {
    slug: "isoamyl-acetate",
    name: "Isoamyl Acetate",
    category: "aromatic-chemicals",
    summary: "Banana-character fruity ester used widely in flavour compounding.",
    casNumber: "123-92-2",
    molecularFormula: "C7H14O2",
    typicalGrade: "99%+",
    physicalForm: "Liquid",
    synonyms: ["Isopentyl acetate", "Banana oil"],
    applications: ["Flavours", "Food Industry", "Perfumery", "Solvent"],
    keywords: ["isoamyl", "acetate", "banana", "fruity", "flavouring", "isopentyl"],
  },
  {
    slug: "isoamyl-butyrate",
    name: "Isoamyl Butyrate",
    category: "aromatic-chemicals",
    summary: "Pear-character fruity ester used in flavour and beverage applications.",
    casNumber: "106-27-4",
    molecularFormula: "C9H18O2",
    typicalGrade: "98%+",
    physicalForm: "Liquid",
    applications: ["Flavours", "Food Industry", "Beverages"],
    keywords: ["isoamyl", "butyrate", "pear", "fruity", "ester"],
  },
  {
    slug: "ethyl-benzoate",
    name: "Ethyl Benzoate",
    category: "aromatic-chemicals",
    summary: "Sweet aromatic ester with a wintergreen-leaning odour profile.",
    casNumber: "93-89-0",
    molecularFormula: "C9H10O2",
    typicalGrade: "99%+",
    physicalForm: "Liquid",
    applications: ["Perfumery", "Flavours", "Solvent"],
    keywords: ["ethyl", "benzoate", "sweet", "wintergreen", "ester"],
  },
  {
    slug: "indole-powder",
    name: "Indole Powder",
    category: "aromatic-chemicals",
    summary: "Crystalline aromatic heterocycle used at trace levels in fine fragrance.",
    overview:
      "Indole is used in very small proportions to give white-floral accords their natural depth, and is also a building block in chemical synthesis. It is supplied as a crystalline solid.",
    casNumber: "120-72-9",
    molecularFormula: "C8H7N",
    typicalGrade: "99%+",
    physicalForm: "Powder / Crystalline solid",
    synonyms: ["1H-Indole", "Benzopyrrole"],
    applications: ["Perfumery", "Fine Fragrance", "Chemical Synthesis"],
    keywords: ["indole", "powder", "crystalline", "aromatic", "heterocycle", "floral"],
  },
  {
    slug: "methyl-salicylate",
    name: "Methyl Salicylate",
    category: "aromatic-chemicals",
    summary: "Wintergreen ester with a characteristic minty-medicinal aroma.",
    overview:
      "Methyl salicylate, commonly known as wintergreen, is used in topical preparations, oral care and flavour work. It has a strong, immediately recognisable minty-medicinal character.",
    casNumber: "119-36-8",
    molecularFormula: "C8H8O3",
    typicalGrade: "99%+",
    physicalForm: "Liquid",
    synonyms: ["Wintergreen oil (synthetic)", "Methyl 2-hydroxybenzoate"],
    applications: ["Topical Preparations", "Oral Care", "Flavours", "Perfumery"],
    keywords: ["methyl", "salicylate", "wintergreen", "minty", "topical"],
  },
  {
    slug: "menthol",
    name: "Menthol",
    category: "aromatic-chemicals",
    summary: "Crystalline cooling agent with a clean, refreshing mint character.",
    overview:
      "Menthol is the principal cooling agent used across oral care, confectionery, topical preparations and tobacco-free mint applications. It is supplied in crystal form.",
    casNumber: "89-78-1",
    molecularFormula: "C10H20O",
    typicalGrade: "99%+",
    physicalForm: "Crystals",
    synonyms: ["Menthol crystals", "2-Isopropyl-5-methylcyclohexanol"],
    applications: ["Oral Care", "Pharmaceutical", "Cosmetics", "Food Industry", "Confectionery"],
    keywords: ["menthol", "crystals", "cooling", "mint", "refreshing"],
  },
  {
    slug: "methyl-benzoate",
    name: "Methyl Benzoate",
    category: "aromatic-chemicals",
    summary: "Aromatic ester with a pleasant fruity-floral odour, also used as a solvent.",
    casNumber: "93-58-3",
    molecularFormula: "C8H8O2",
    typicalGrade: "99%+",
    physicalForm: "Liquid",
    applications: ["Perfumery", "Flavours", "Solvent"],
    keywords: ["methyl", "benzoate", "fruity", "ester", "solvent"],
  },
  {
    slug: "yara-yara-crystal",
    name: "Yara Yara Crystal",
    category: "aromatic-chemicals",
    summary: "Specialty aromatic crystal used in classical perfumery accords.",
    casNumber: "93-04-9",
    molecularFormula: "C11H10O",
    molecularWeight: "158.20 g/mol",
    physicalForm: "Crystals",
    synonyms: ["2-Methoxynaphthalene (Yara Yara)", "Methyl 2-naphthyl ether", "Nerolin Yara Yara"],
    applications: ["Perfumery", "Fine Fragrance", "Specialty Compounding"],
    keywords: ["yara yara", "crystal", "specialty", "aromatic", "perfumery", "methoxynaphthalene", "nerolin"],
  },

  /* ------------------------------- Essential Oils ----------------------- */
  {
    slug: "lemongrass-oil",
    name: "Lemongrass Oil",
    category: "essential-oils",
    summary: "Steam-distilled lemongrass oil with a fresh, citral-led citrus character.",
    overview:
      "Lemongrass oil is valued for its bright citrus top note and its citral content, which also makes it a feedstock for downstream aroma chemistry. Buyers working to a citral percentage should state the required range with the enquiry.",
    typicalGrade: "Natural essential oil; constituent profile confirmed per lot",
    physicalForm: "Liquid",
    applications: ["Aromatherapy", "Perfumery", "Flavours", "Household & Insect Repellent"],
    keywords: ["lemongrass", "citrus", "citral", "steam distilled", "natural", "essential oil"],
  },
  {
    slug: "cinnamon-oil",
    name: "Cinnamon Oil",
    category: "essential-oils",
    summary: "Warm, spicy essential oil with the characteristic cinnamon profile.",
    typicalGrade: "Natural essential oil; constituent profile confirmed per lot",
    physicalForm: "Liquid",
    applications: ["Aromatherapy", "Flavours", "Perfumery", "Traditional Preparations"],
    keywords: ["cinnamon", "spicy", "warm", "cinnamaldehyde", "essential oil"],
  },
  {
    slug: "clove-oil",
    name: "Clove Oil",
    category: "essential-oils",
    summary: "Strongly spicy essential oil, rich in eugenol.",
    overview:
      "Clove oil is one of the highest-eugenol natural oils and is used both directly and as the starting material for eugenol isolation. Bud, leaf and stem oils differ in profile — please specify which is required.",
    typicalGrade: "Natural essential oil; constituent profile confirmed per lot",
    physicalForm: "Liquid",
    applications: ["Dental & Oral Care", "Aromatherapy", "Flavours", "Eugenol Feedstock"],
    keywords: ["clove", "spicy", "eugenol", "dental", "essential oil"],
  },
  {
    slug: "eucalyptus-oil",
    name: "Eucalyptus Oil",
    category: "essential-oils",
    summary: "Refreshing camphoraceous oil, rich in eucalyptol (1,8-cineole).",
    typicalGrade: "Natural essential oil; constituent profile confirmed per lot",
    physicalForm: "Liquid",
    synonyms: ["Eucalyptus globulus oil"],
    applications: ["Pharmaceutical", "Aromatherapy", "Personal Care", "Respiratory Preparations"],
    keywords: ["eucalyptus", "cineole", "eucalyptol", "camphor", "refreshing", "essential oil"],
  },
  {
    slug: "peppermint-oil",
    name: "Peppermint Oil",
    category: "essential-oils",
    summary: "Cooling essential oil with a fresh, menthol-led mint character.",
    typicalGrade: "Natural essential oil; constituent profile confirmed per lot",
    physicalForm: "Liquid",
    synonyms: ["Mentha piperita oil"],
    applications: ["Food Industry", "Oral Care", "Pharmaceutical", "Cosmetics"],
    keywords: ["peppermint", "mentha", "cooling", "menthol", "mint", "essential oil"],
  },
  {
    slug: "patchouli-oil",
    name: "Patchouli Oil",
    category: "essential-oils",
    summary: "Earthy, musky essential oil with excellent tenacity as a base note.",
    typicalGrade: "Natural essential oil; constituent profile confirmed per lot",
    physicalForm: "Liquid",
    applications: ["Perfumery", "Aromatherapy", "Cosmetics", "Traditional Preparations"],
    keywords: ["patchouli", "earthy", "musky", "base note", "essential oil"],
  },
  {
    slug: "eugenol",
    name: "Eugenol",
    category: "essential-oils",
    summary: "Phenolic aroma compound with a clove-like character, isolated from clove oil.",
    casNumber: "97-53-0",
    molecularFormula: "C10H12O2",
    typicalGrade: "99%+",
    physicalForm: "Liquid",
    synonyms: ["4-Allyl-2-methoxyphenol"],
    applications: ["Dental & Oral Care", "Perfumery", "Flavours", "Pharmaceutical"],
    keywords: ["eugenol", "clove", "phenolic", "dental", "aroma isolate"],
  },
  {
    slug: "methyl-eugenol",
    name: "Methyl Eugenol",
    category: "essential-oils",
    summary: "Sweet, spicy aroma compound with a carnation-like character.",
    casNumber: "93-15-2",
    molecularFormula: "C11H14O2",
    typicalGrade: "99%+",
    physicalForm: "Liquid",
    synonyms: ["4-Allylveratrole", "Eugenol methyl ether"],
    applications: ["Perfumery", "Flavours", "Cosmetics"],
    keywords: ["methyl", "eugenol", "sweet", "spicy", "carnation", "aroma isolate"],
  },
  {
    slug: "anethole",
    name: "Anethole",
    category: "essential-oils",
    summary: "Sweet aroma compound with the characteristic anise profile.",
    casNumber: "104-46-1",
    molecularFormula: "C10H12O",
    typicalGrade: "99%+",
    physicalForm: "Liquid / Crystalline below room temperature",
    synonyms: ["trans-Anethole", "Anise camphor"],
    applications: ["Flavours", "Confectionery", "Perfumery", "Pharmaceutical"],
    keywords: ["anethole", "anise", "sweet", "liquorice", "flavouring"],
  },
  {
    slug: "sandalwood-oil",
    name: "Sandalwood Oil",
    category: "essential-oils",
    summary: "Woody, creamy essential oil used as a premium perfumery base note.",
    typicalGrade: "Natural essential oil; constituent profile confirmed per lot",
    physicalForm: "Liquid",
    applications: ["Perfumery", "Aromatherapy", "Cosmetics", "Traditional Preparations"],
    keywords: ["sandalwood", "woody", "creamy", "santalol", "essential oil"],
  },
  {
    slug: "rosemary-oil",
    name: "Rosemary Oil",
    category: "essential-oils",
    summary: "Herbaceous essential oil with a fresh, woody-camphoraceous character.",
    typicalGrade: "Natural essential oil; constituent profile confirmed per lot",
    physicalForm: "Liquid",
    applications: ["Aromatherapy", "Hair Care", "Flavours", "Personal Care"],
    keywords: ["rosemary", "herbaceous", "woody", "hair care", "essential oil"],
  },
  {
    slug: "tea-tree-oil",
    name: "Tea Tree Oil",
    category: "essential-oils",
    summary: "Melaleuca oil with a fresh, camphoraceous character, used widely in personal care formulations.",
    typicalGrade: "Natural essential oil; constituent profile confirmed per lot",
    physicalForm: "Liquid",
    synonyms: ["Melaleuca alternifolia oil"],
    applications: ["Skin Care", "Personal Care", "Aromatherapy", "Household"],
    keywords: ["tea tree", "melaleuca", "terpinen", "skin care", "essential oil"],
  },

  /* ---------------------- Ayurvedic Products — Herbs -------------------- */
  {
    slug: "ashwagandha",
    name: "Ashwagandha",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "root",
    tone: "#B08A5E",
    summary: "Withania somnifera root, one of the most widely traded Ayurvedic raw materials.",
    typicalGrade: "Natural grade",
    synonyms: ["Withania somnifera", "Indian winter cherry"],
    applications: ["Ayurvedic Formulation", "Dietary Supplements", "Extraction Feedstock"],
    keywords: ["ashwagandha", "withania", "somnifera", "root", "herb"],
  },
  {
    slug: "amla",
    name: "Amla",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "fruit",
    tone: "#8FA03C",
    summary: "Indian gooseberry fruit, a long-established raw material in Ayurvedic formulation.",
    typicalGrade: "Natural grade",
    synonyms: ["Emblica officinalis", "Indian gooseberry"],
    applications: ["Dietary Supplements", "Hair & Personal Care", "Ayurvedic Formulation"],
    keywords: ["amla", "emblica", "gooseberry", "fruit", "herb"],
  },
  {
    slug: "harad",
    name: "Harad",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "fruit",
    tone: "#8A6A3C",
    summary: "Terminalia chebula fruit, one of the three components of Triphala.",
    typicalGrade: "Natural grade",
    synonyms: ["Terminalia chebula", "Haritaki"],
    applications: ["Ayurvedic Formulation", "Triphala Blends", "Extraction Feedstock"],
    keywords: ["harad", "haritaki", "terminalia", "chebula", "triphala"],
  },
  {
    slug: "baheda",
    name: "Baheda",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "fruit",
    tone: "#7A5F3A",
    summary: "Terminalia bellirica fruit, one of the three components of Triphala.",
    typicalGrade: "Natural grade",
    synonyms: ["Terminalia bellirica", "Bibhitaki"],
    applications: ["Ayurvedic Formulation", "Triphala Blends", "Extraction Feedstock"],
    keywords: ["baheda", "bibhitaki", "terminalia", "bellirica", "triphala"],
  },
  {
    slug: "gokhru",
    name: "Gokhru",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "spiky-fruit",
    tone: "#A08A55",
    summary: "Tribulus terrestris fruit, a long-used raw material in traditional formulation.",
    typicalGrade: "Natural grade",
    synonyms: ["Tribulus terrestris", "Gokshura"],
    applications: ["Ayurvedic Formulation", "Dietary Supplements", "Extraction Feedstock"],
    keywords: ["gokhru", "gokshura", "tribulus", "terrestris", "herb"],
  },
  {
    slug: "shatavari",
    name: "Shatavari",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "root",
    tone: "#C2A882",
    summary: "Asparagus racemosus root, a widely traded raw material for Ayurvedic formulations.",
    typicalGrade: "Natural grade",
    synonyms: ["Asparagus racemosus"],
    applications: ["Ayurvedic Formulation", "Dietary Supplements", "Extraction Feedstock"],
    keywords: ["shatavari", "asparagus", "racemosus", "root", "herb"],
  },
  {
    slug: "jamun-beej",
    name: "Jamun Beej",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "seed",
    tone: "#5B4A6B",
    summary: "Syzygium cumini (Java plum) seed, a traditional Ayurvedic raw material.",
    typicalGrade: "Natural grade",
    synonyms: ["Syzygium cumini seed", "Jamun seed", "Java plum seed"],
    applications: ["Ayurvedic Formulation", "Dietary Supplements", "Extraction Feedstock"],
    keywords: ["jamun", "beej", "syzygium", "cumini", "seed"],
  },
  {
    slug: "karela",
    name: "Karela",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "pod",
    tone: "#6E8A3A",
    summary: "Momordica charantia (bitter gourd) fruit, traded dried as an Ayurvedic raw material.",
    typicalGrade: "Natural grade",
    synonyms: ["Momordica charantia", "Bitter gourd", "Bitter melon"],
    applications: ["Ayurvedic Formulation", "Dietary Supplements", "Extraction Feedstock"],
    keywords: ["karela", "momordica", "bitter gourd", "bitter melon"],
  },
  {
    slug: "nasottar",
    name: "Nasottar",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "leaf",
    tone: "#5A7D42",
    summary: "Traditional Ayurvedic raw material supplied against customer specification.",
    typicalGrade: "Natural grade",
    applications: ["Ayurvedic Formulation", "Traditional Preparations"],
    keywords: ["nasottar", "traditional", "ayurvedic", "herb"],
  },
  {
    slug: "vavding",
    name: "Vavding",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "seed",
    tone: "#6B4A3A",
    summary: "Embelia ribes fruit, used in classical Ayurvedic formulations.",
    typicalGrade: "Natural grade",
    synonyms: ["Embelia ribes", "Vidanga", "False black pepper"],
    applications: ["Ayurvedic Formulation", "Traditional Preparations", "Extraction Feedstock"],
    keywords: ["vavding", "vidanga", "embelia", "ribes", "herb"],
  },
  {
    slug: "lindi-pepper",
    name: "Lindi Pepper",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "pod",
    tone: "#6B4A32",
    summary: "Piper longum (long pepper), used as both a spice and an Ayurvedic raw material.",
    typicalGrade: "Natural grade",
    synonyms: ["Piper longum", "Long pepper", "Pippali"],
    applications: ["Ayurvedic Formulation", "Spice", "Extraction Feedstock"],
    keywords: ["lindi", "pippali", "long pepper", "piper longum", "spice"],
  },
  {
    slug: "sunth-ginger",
    name: "Sunth (Ginger)",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "rhizome",
    tone: "#C2A05A",
    summary: "Dried ginger rhizome, used as a spice and Ayurvedic raw material.",
    typicalGrade: "Natural grade",
    synonyms: ["Zingiber officinale", "Dry ginger", "Sonth"],
    applications: ["Ayurvedic Formulation", "Spice", "Food Industry", "Extraction Feedstock"],
    keywords: ["sunth", "sonth", "ginger", "zingiber", "dry ginger", "spice"],
  },
  {
    slug: "nimboda-beej",
    name: "Nimboda Beej",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "seed",
    tone: "#8A7A4A",
    summary: "Neem (Azadirachta indica) seed, used in traditional and industrial applications.",
    typicalGrade: "Natural grade",
    synonyms: ["Neem seed", "Azadirachta indica seed"],
    applications: ["Ayurvedic Formulation", "Traditional Preparations", "Extraction Feedstock"],
    keywords: ["nimboda", "beej", "neem seed", "azadirachta", "seed"],
  },
  {
    slug: "garcinia-cambogia",
    name: "Garcinia Cambogia",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "fruit",
    tone: "#9A6B3A",
    summary: "Garcinia gummi-gutta rind, a widely traded botanical raw material.",
    typicalGrade: "Natural grade",
    synonyms: ["Garcinia gummi-gutta", "Malabar tamarind"],
    applications: ["Dietary Supplements", "Extraction Feedstock", "Traditional Preparations"],
    keywords: ["garcinia", "cambogia", "malabar tamarind", "hca", "botanical"],
  },
  {
    slug: "nagarmotha",
    name: "Nagarmotha",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "rhizome",
    tone: "#7A6242",
    summary: "Cyperus rotundus (nut grass) rhizome, used in Ayurvedic and perfumery applications.",
    typicalGrade: "Natural grade",
    synonyms: ["Cyperus rotundus", "Nut grass", "Musta"],
    applications: ["Ayurvedic Formulation", "Perfumery Raw Material", "Extraction Feedstock"],
    keywords: ["nagarmotha", "cyperus", "rotundus", "musta", "nut grass"],
  },
  {
    slug: "danti-beej",
    name: "Danti Beej",
    category: "ayurvedic-products",
    group: "Herbs & Raw Materials",
    visual: "seed",
    tone: "#7A6A4A",
    summary: "Baliospermum montanum seed, used in classical Ayurvedic formulations.",
    typicalGrade: "Natural grade",
    synonyms: ["Baliospermum montanum seed", "Danti seed"],
    applications: ["Ayurvedic Formulation", "Traditional Preparations"],
    keywords: ["danti", "beej", "baliospermum", "seed", "ayurvedic"],
  },

  /* --------------------- Ayurvedic Products — Powders ------------------- */
  {
    slug: "ashwagandha-powder",
    name: "Ashwagandha Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#B08A5E",
    summary: "Milled Withania somnifera root powder.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Withania somnifera root powder"],
    applications: ["Dietary Supplements", "Ayurvedic Formulation", "Nutraceutical Blending"],
    keywords: ["ashwagandha", "powder", "withania", "root powder", "somnifera"],
  },
  {
    slug: "amla-powder",
    name: "Amla Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#8FA03C",
    summary: "Milled Indian gooseberry fruit powder.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Emblica officinalis powder"],
    applications: ["Dietary Supplements", "Hair & Personal Care", "Ayurvedic Formulation"],
    keywords: ["amla", "powder", "emblica", "gooseberry", "fruit powder"],
  },
  {
    slug: "harad-powder",
    name: "Harad Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#8A6A3C",
    summary: "Milled Terminalia chebula fruit powder.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Haritaki powder", "Terminalia chebula powder"],
    applications: ["Ayurvedic Formulation", "Triphala Blending", "Dietary Supplements"],
    keywords: ["harad", "haritaki", "powder", "terminalia", "chebula"],
  },
  {
    slug: "triphala-powder",
    name: "Triphala Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#7A5230",
    summary: "Classical three-fruit blend of Harad, Baheda and Amla in powder form.",
    overview:
      "Triphala is the classical Ayurvedic combination of Haritaki (Harad), Bibhitaki (Baheda) and Amalaki (Amla). Buyers working to a particular ratio or mesh size should confirm it with the enquiry.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Triphala churna"],
    applications: ["Ayurvedic Formulation", "Dietary Supplements", "Nutraceutical Blending"],
    keywords: ["triphala", "powder", "churna", "three fruits", "harad baheda amla"],
  },
  {
    slug: "neem-powder",
    name: "Neem Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#4E7A3A",
    summary: "Milled neem leaf powder.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Azadirachta indica leaf powder"],
    applications: ["Personal Care", "Ayurvedic Formulation", "Agricultural & Household"],
    keywords: ["neem", "powder", "azadirachta", "leaf powder"],
  },
  {
    slug: "tulsi-powder",
    name: "Tulsi Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#3E6B38",
    summary: "Milled holy basil leaf powder.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Ocimum sanctum powder", "Holy basil powder"],
    applications: ["Dietary Supplements", "Ayurvedic Formulation", "Herbal Teas"],
    keywords: ["tulsi", "powder", "holy basil", "ocimum", "leaf powder"],
  },
  {
    slug: "gokhru-powder",
    name: "Gokhru Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#A08A55",
    summary: "Milled Tribulus terrestris fruit powder.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Gokshura powder", "Tribulus terrestris powder"],
    applications: ["Dietary Supplements", "Ayurvedic Formulation", "Nutraceutical Blending"],
    keywords: ["gokhru", "gokshura", "powder", "tribulus"],
  },
  {
    slug: "karela-powder",
    name: "Karela Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#6E8A3A",
    summary: "Milled bitter gourd powder.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Momordica charantia powder", "Bitter gourd powder"],
    applications: ["Dietary Supplements", "Ayurvedic Formulation", "Nutraceutical Blending"],
    keywords: ["karela", "powder", "momordica", "bitter gourd"],
  },
  {
    slug: "sunth-powder",
    name: "Sunth Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#C2A05A",
    summary: "Milled dry ginger powder.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Dry ginger powder", "Sonth powder", "Zingiber officinale powder"],
    applications: ["Food Industry", "Ayurvedic Formulation", "Spice Blending"],
    keywords: ["sunth", "sonth", "powder", "ginger", "dry ginger"],
  },
  {
    slug: "garcinia-cambogia-powder",
    name: "Garcinia Cambogia Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#9A6B3A",
    summary: "Milled Garcinia rind powder.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Garcinia gummi-gutta powder", "Malabar tamarind powder"],
    applications: ["Dietary Supplements", "Nutraceutical Blending", "Extraction Feedstock"],
    keywords: ["garcinia", "cambogia", "powder", "malabar tamarind"],
  },
  {
    slug: "moringa-powder",
    name: "Moringa Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#4F7C42",
    summary: "Milled Moringa oleifera leaf powder.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Moringa oleifera leaf powder", "Drumstick leaf powder"],
    applications: ["Dietary Supplements", "Food & Beverage", "Nutraceutical Blending"],
    keywords: ["moringa", "powder", "oleifera", "leaf powder", "drumstick"],
  },
  {
    slug: "turmeric-powder",
    name: "Turmeric Powder",
    category: "ayurvedic-products",
    group: "Powders",
    tone: "#C8901F",
    summary: "Milled Curcuma longa rhizome powder.",
    overview:
      "Turmeric is traded both as a culinary spice and as a curcuminoid feedstock. Buyers working to a curcumin percentage should state the required range with the enquiry so material can be sourced accordingly.",
    typicalGrade: "Natural grade",
    physicalForm: "Powder",
    synonyms: ["Curcuma longa powder", "Haldi powder"],
    applications: ["Food Industry", "Dietary Supplements", "Ayurvedic Formulation", "Extraction Feedstock"],
    keywords: ["turmeric", "haldi", "powder", "curcuma", "curcumin"],
  },
  {
    slug: "shilajit-powder",
    name: "Shilajit Powder",
    category: "ayurvedic-products",
    group: "Powders",
    visual: "resin",
    tone: "#3B2E24",
    summary: "Shilajit powder standardised to 3%, 5% or 7% fulvic acid for supplement and Ayurvedic manufacturers.",
    overview:
      "Shilajit (asphaltum) powder is offered in three fulvic acid specifications — 3%, 5% and 7%. State the grade you need together with any heavy-metal, microbial or other test requirements of your destination market; specification and documentation are confirmed per lot on enquiry.",
    typicalGrade: "3%, 5% or 7% fulvic acid",
    physicalForm: "Powder",
    synonyms: ["Shilajit 3%", "Shilajit 5%", "Shilajit 7%", "Asphaltum powder", "Mumijo"],
    applications: ["Dietary Supplements", "Ayurvedic Formulation", "Nutraceutical Blending"],
    keywords: ["shilajit", "shilajit powder", "fulvic acid", "3%", "5%", "7%", "asphaltum", "bulk shilajit powder"],
    seo: {
      title: "Shilajit Powder Bulk Supplier | 3%, 5%, 7% Fulvic Acid",
      description:
        "Bulk shilajit powder at 3%, 5% or 7% fulvic acid for supplement and Ayurvedic manufacturers. Specs and test documents on enquiry. Ahmedabad, India.",
    },
  },

  /* ------------------------------------ Metals -------------------------- */
  {
    slug: "selenium-metal-powder",
    name: "Selenium Metal Powder",
    category: "metals",
    summary: "High-purity selenium metal powder for industrial, glass and laboratory applications.",
    overview:
      "Selenium is used in glass decolourising and colouring, electronics, metallurgy and as a trace element source. It is supplied here in powder form.",
    casNumber: "7782-49-2",
    pubchemCid: 6326970,
    hazard: "Toxic if swallowed or inhaled (H301, H331); organ damage on repeated exposure (H373)",
    molecularFormula: "Se",
    molecularWeight: "78.97 g/mol",
    typicalGrade: "99.9%",
    physicalForm: "Powder",
    synonyms: ["Selenium metal", "Grey selenium", "Elemental selenium"],
    applications: ["Glass Industry", "Electronics", "Metallurgy", "Laboratory & Research"],
    keywords: ["selenium", "metal", "selenium metal", "powder", "high purity", "se", "industrial"],
  },
  {
    slug: "iodine",
    name: "Iodine",
    category: "metals",
    summary: "High-purity iodine for pharmaceutical, antiseptic and industrial use.",
    casNumber: "7553-56-2",
    pubchemCid: 807,
    hazard: "Harmful in contact with skin or if inhaled (H312, H332); very toxic to aquatic life (H400)",
    molecularFormula: "I2",
    molecularWeight: "253.81 g/mol",
    typicalGrade: "99.5%",
    physicalForm: "Solid (resublimed crystals)",
    synonyms: ["Resublimed iodine", "Iodine crystals"],
    applications: ["Pharmaceutical", "Antiseptic Preparations", "Industrial Chemistry", "Laboratory & Research"],
    keywords: ["iodine", "i2", "resublimed", "high purity", "antiseptic"],
  },
  {
    slug: "sodium-metal",
    name: "Sodium Metal",
    category: "metals",
    summary: "Elemental sodium, a soft alkali metal used as a strong reducing agent in chemical synthesis.",
    overview:
      "Sodium metal is supplied against the grade, form and packing agreed at enquiry stage. Because it is water-reactive, handling, packing and transport arrangements are confirmed for every order before despatch — please state your intended grade, quantity, destination and end use with your enquiry.",
    casNumber: "7440-23-5",
    pubchemCid: 5360545,
    unNumber: "UN 1428",
    hazard: "Water-reactive, releases flammable gas (H260); causes severe burns (H314); dangerous good UN 1428",
    molecularFormula: "Na",
    molecularWeight: "22.99 g/mol",
    physicalForm: "Solid",
    appearance: "Soft, silvery-white metal that tarnishes rapidly in air",
    meltingPoint: "97.8 °C",
    boilingPoint: "883 °C",
    density: "0.968 g/cm³ at 20 °C",
    storage:
      "Water-reactive. Stored and shipped protected from moisture and air, under mineral oil or an inert atmosphere, in line with applicable dangerous-goods requirements.",
    synonyms: ["Natrium", "Sodium (elemental)", "Na metal"],
    applications: [
      "Reducing Agent in Organic Synthesis",
      "Sodium Alkoxide Manufacture",
      "Pharmaceutical & Fine Chemical Intermediates",
      "Metal Reduction",
      "Laboratory & Research",
    ],
    keywords: ["sodium", "metal", "na", "alkali metal", "reducing agent", "sodium metal supplier"],
    technicalNote:
      "General information: sodium is an alkali metal that reacts vigorously with water and moist air, releasing hydrogen. It is classified as a dangerous good for transport and is handled under inert conditions. Grade, form, purity and packing are confirmed per order.",
    seo: {
      title: "Sodium Metal CAS 7440-23-5 Supplier, India (UN 1428)",
      description:
        "Sodium metal (CAS 7440-23-5) for chemical synthesis and reduction. Grade, packing and handling confirmed per order. Ahmedabad, India.",
    },
  },
  {
    /*
     * Composition, HS code wording and regulatory basis supplied by the owner (Dec 2026).
     * Trading basis confirmed by the owner (13 Dec 2026): Sheetal Aromatics is the supplier.
     * TODO(owner): physical form, packing, lot size, availability, origin process,
     *   moisture / LOI, sample policy, UN number and transport class (from the SDS).
     * Published 13 Dec 2026 on the owner's go-ahead. After deploy run
     * `npm run blog:indexnow -- /products/metals/nickel-spent-catalyst /products/metals`
     * (in Git Bash prefix MSYS_NO_PATHCONV=1) and request indexing in Search Console.
     */
    slug: "nickel-spent-catalyst",
    name: "Nickel Spent Catalyst",
    category: "metals",
    updated: "2026-12-13",
    wasteStream: true,
    mixture: true,
    summary: "Nickel-bearing spent catalyst for nickel recyclers, refiners and smelters, assayed lot by lot.",
    composition: [
      { component: "Nickel (Ni)", value: "27.331%" },
      { component: "Zinc oxide (ZnO)", value: "35.032%" },
      { component: "Sulphur trioxide (SO₃)", value: "20.835%", note: "sulphur expressed as SO₃" },
      { component: "Aluminium oxide (Al₂O₃)", value: "10.427%" },
      // TODO(owner): confirm the balance (moisture / loss on ignition / others); 6.4% is by difference.
      { component: "Balance", value: "≈ 6.4%", note: "moisture, loss on ignition and others, by difference" },
    ],
    highlights: [
      { label: "Nickel (Ni)", value: "27.33%" },
      { label: "Zinc oxide (ZnO)", value: "35.03%" },
      { label: "CAS number", value: "Not applicable (mixture)" },
    ],
    hsCode: "2620 99 00",
    hsCodeNote: "commonly declared for spent nickel catalyst; final classification confirmed per shipment",
    altIdentifiers: [{ propertyID: "Basel Convention", value: "B1120" }],
    regulatory: [
      {
        label: "Basel Convention",
        value: "Annex IX entry B1120, unless a lot shows an Annex III hazardous characteristic (then Annex VIII A2030)",
      },
      {
        label: "India",
        value: "Hazardous and Other Wastes (Management and Transboundary Movement) Rules, 2016: sold to authorised recyclers",
      },
    ],
    documents: "Assay report (certificate of analysis) with each lot; SDS on request",
    enquiryMessage:
      "Hello, I am interested in Nickel Spent Catalyst (Ni 27.33%). Please share availability, lot size and price.",
    synonyms: ["Spent Nickel Catalyst", "Spent Ni Catalyst", "Nickel-bearing spent catalyst", "Ni–ZnO spent catalyst"],
    applications: [
      "Nickel Recycling & Refining",
      "Nickel Sulphate & Nickel Salts (Hydrometallurgy)",
      "Nickel-Bearing Alloys (Pyrometallurgy)",
      "Zinc Recovery",
    ],
    keywords: [
      "nickel spent catalyst",
      "spent nickel catalyst",
      "spent ni catalyst",
      "nickel catalyst scrap",
      "nickel recycling",
      "zinc oxide",
      "zno",
      "b1120",
      "hs 2620 99 00",
    ],
    seo: {
      title: "Nickel Spent Catalyst (Ni 27.3%) Supplier India",
      description:
        "Nickel spent catalyst, 27.33% Ni and 35.03% ZnO, for authorised nickel recyclers and refiners. Assay report with each lot. Ahmedabad, India. Request a quote.",
    },
  },

  /* ------------------------------ Pharma Intermediates ------------------ */
  {
    slug: "2-mercapto-5-methoxybenzimidazole",
    name: "2-Mercapto-5-Methoxybenzimidazole",
    category: "pharma-intermediates",
    summary:
      "Substituted benzimidazole thiol used as a building block in pharmaceutical synthesis.",
    overview:
      "2-Mercapto-5-Methoxybenzimidazole is a methoxy-substituted benzimidazole-2-thiol. It is handled as a pharmaceutical intermediate and supplied against the buyer's own specification — assay, impurity limits, packing and documentation are confirmed at enquiry stage.",
    casNumber: "37052-78-1",
    molecularFormula: "C8H8N2OS",
    molecularWeight: "180.23 g/mol",
    physicalForm: "Solid",
    synonyms: [
      "5-Methoxy-2-mercaptobenzimidazole",
      "2-Mercapto-5-methoxy-1H-benzimidazole",
      "5-Methoxy-1H-benzimidazole-2-thiol",
    ],
    applications: ["Pharmaceutical Synthesis", "Fine Chemical Manufacturing", "Laboratory & Research"],
    keywords: [
      "2-mercapto-5-methoxybenzimidazole",
      "5-methoxy-2-mercaptobenzimidazole",
      "benzimidazole",
      "37052-78-1",
      "pharma intermediate",
      "mmbi",
    ],
    technicalNote:
      "General information: this compound is a known benzimidazole intermediate documented in the published literature and in supplier catalogues, including in routes to substituted benzimidazole active ingredients. This is general chemistry context about the substance and is not a statement about a specific grade, assay or application of material supplied by Sheetal Aromatics.",
    seo: {
      title: "2-Mercapto-5-Methoxybenzimidazole | CAS 37052-78-1",
      description:
        "2-Mercapto-5-Methoxybenzimidazole (CAS 37052-78-1) supplied as a pharmaceutical intermediate from Ahmedabad, India. Request a quotation.",
    },
  },
  {
    slug: "2-mercapto-benzimidazole",
    name: "2-Mercapto Benzimidazole",
    category: "pharma-intermediates",
    summary: "Benzimidazole thiol used as an intermediate and in industrial applications.",
    casNumber: "583-39-1",
    molecularFormula: "C7H6N2S",
    molecularWeight: "150.20 g/mol",
    typicalGrade: "98%+",
    physicalForm: "Solid",
    synonyms: ["2-Mercaptobenzimidazole", "1H-Benzimidazole-2-thiol", "MBI"],
    applications: ["Pharmaceutical Synthesis", "Fine Chemical Manufacturing", "Industrial Additive"],
    keywords: ["mercapto", "benzimidazole", "mbi", "583-39-1", "thiol", "intermediate"],
  },
  {
    slug: "diphenyl-acetonitrile",
    name: "Diphenyl Acetonitrile",
    category: "pharma-intermediates",
    summary: "Diphenyl-substituted nitrile used as an intermediate in pharmaceutical synthesis.",
    casNumber: "86-29-3",
    molecularFormula: "C14H11N",
    molecularWeight: "193.24 g/mol",
    typicalGrade: "98%+",
    physicalForm: "Solid",
    synonyms: ["2,2-Diphenylacetonitrile", "α-Phenylbenzeneacetonitrile"],
    applications: ["Pharmaceutical Synthesis", "Fine Chemical Manufacturing", "Laboratory & Research"],
    keywords: ["diphenyl", "acetonitrile", "86-29-3", "nitrile", "intermediate"],
  },
  {
    slug: "diphenyl-acetic-acid",
    name: "Diphenyl Acetic Acid",
    category: "pharma-intermediates",
    summary: "Diphenyl-substituted carboxylic acid used as a pharmaceutical building block.",
    casNumber: "117-34-0",
    molecularFormula: "C14H12O2",
    molecularWeight: "212.24 g/mol",
    typicalGrade: "98%+",
    physicalForm: "Solid",
    synonyms: ["2,2-Diphenylacetic acid", "α-Phenylphenylacetic acid"],
    applications: ["Pharmaceutical Synthesis", "Fine Chemical Manufacturing", "Laboratory & Research"],
    keywords: ["diphenyl", "acetic acid", "117-34-0", "carboxylic acid", "intermediate"],
  },
  {
    slug: "dimethyl-isopropyl-chloride-hydrochloride",
    name: "Dimethyl Isopropyl Chloride Hydrochloride",
    category: "pharma-intermediates",
    summary: "Specialised intermediate supplied against customer specification.",
    typicalGrade: "98%+",
    physicalForm: "Solid",
    applications: ["Pharmaceutical Synthesis", "Fine Chemical Manufacturing"],
    keywords: ["dimethyl", "isopropyl", "chloride", "hydrochloride", "intermediate"],
  },
  {
    slug: "benzhydryl-thioacetamide",
    name: "Benzhydryl Thioacetamide",
    category: "pharma-intermediates",
    summary: "Benzhydryl thioether amide used as an intermediate in pharmaceutical synthesis.",
    casNumber: "68524-30-1",
    molecularFormula: "C15H15NOS",
    molecularWeight: "257.35 g/mol",
    typicalGrade: "98%+",
    physicalForm: "Solid",
    synonyms: ["2-(Benzhydrylthio)acetamide", "2-[(Diphenylmethyl)thio]acetamide", "Benhydryl thioacetamide"],
    applications: ["Pharmaceutical Synthesis", "Fine Chemical Manufacturing"],
    keywords: ["benzhydryl", "benhydryl", "thioacetamide", "diphenylmethylthio", "68524-30-1", "intermediate"],
  },
  {
    slug: "2-2-diphenyl-4-bromo-butyronitrile",
    name: "2,2-Diphenyl-4-Bromo Butyronitrile",
    category: "pharma-intermediates",
    summary: "Brominated diphenyl nitrile used in multi-step pharmaceutical synthesis.",
    casNumber: "39186-58-8",
    molecularFormula: "C16H14BrN",
    molecularWeight: "300.19 g/mol",
    typicalGrade: "98%+",
    physicalForm: "Solid",
    synonyms: ["4-Bromo-2,2-diphenylbutyronitrile", "4-Bromo-2,2-diphenylbutanenitrile"],
    applications: ["Pharmaceutical Synthesis", "Fine Chemical Manufacturing", "Laboratory & Research"],
    keywords: ["diphenyl", "bromo", "butyronitrile", "39186-58-8", "intermediate", "synthesis"],
  },
  {
    slug: "2-phenyl-butyric-acid",
    name: "2-Phenyl Butyric Acid",
    category: "pharma-intermediates",
    summary: "Phenyl-substituted butyric acid used as a pharmaceutical building block.",
    casNumber: "90-27-7",
    molecularFormula: "C10H12O2",
    molecularWeight: "164.20 g/mol",
    typicalGrade: "98%+",
    physicalForm: "Solid",
    synonyms: ["α-Ethylphenylacetic acid", "2-Phenylbutanoic acid"],
    applications: ["Pharmaceutical Synthesis", "Fine Chemical Manufacturing"],
    keywords: ["phenyl", "butyric acid", "90-27-7", "intermediate", "building block"],
  },

  /* ---------------------------- Phase Transfer Catalysts ---------------- */
  {
    slug: "benzyl-triethyl-ammonium-chloride",
    name: "Benzyl Triethyl Ammonium Chloride",
    category: "phase-transfer-catalysts",
    summary: "TEBAC — one of the most widely used quaternary ammonium phase transfer catalysts.",
    overview:
      "Benzyl triethyl ammonium chloride (TEBAC, TEBA) is a quaternary ammonium salt used to carry anions from an aqueous or solid phase into an organic phase, so that alkylation, substitution, carbene and condensation reactions proceed between reagents that would not otherwise mix. It is used across pharmaceutical, agrochemical and fine chemical synthesis and in polymer and resin chemistry. Assay, moisture limit and packing are confirmed against each enquiry.",
    casNumber: "56-37-1",
    molecularFormula: "C13H22ClN",
    molecularWeight: "227.77 g/mol",
    physicalForm: "Crystalline powder",
    synonyms: ["TEBAC", "TEBA", "BTEAC", "Benzyltriethylammonium chloride", "Triethylbenzylammonium chloride"],
    applications: [
      "Phase Transfer Catalysis",
      "Pharmaceutical Synthesis",
      "Agrochemical Synthesis",
      "Polymer & Resin Chemistry",
      "Fine Chemical Manufacturing",
    ],
    keywords: ["tebac", "teba", "bteac", "benzyltriethylammonium", "quaternary ammonium", "phase transfer catalyst", "ptc", "quat"],
    technicalNote:
      "General information: TEBAC is a quaternary ammonium salt and is known to be hygroscopic, so it is normally kept in tightly closed containers away from moisture. This is general chemistry context about the substance and is not a statement about a specific grade or assay of material supplied by Sheetal Aromatics.",
    seo: {
      title: "TEBAC (Benzyl Triethyl Ammonium Chloride) CAS 56-37-1",
      description:
        "Benzyl triethyl ammonium chloride (TEBAC, CAS 56-37-1), a quaternary ammonium phase transfer catalyst, supplied from Ahmedabad, India. Request a quotation.",
    },
  },
  {
    slug: "benzyl-tributyl-ammonium-chloride",
    name: "Benzyl Tributyl Ammonium Chloride",
    category: "phase-transfer-catalysts",
    summary: "Lipophilic quaternary ammonium phase transfer catalyst for alkylation and substitution chemistry.",
    overview:
      "Benzyl tributyl ammonium chloride (BTBAC) carries three butyl chains, which makes it more soluble in organic solvents than its triethyl analogue. It is used as a phase transfer catalyst in alkylation, esterification and nucleophilic substitution reactions, and in polymer chemistry. Assay and packing are confirmed against each enquiry.",
    casNumber: "23616-79-7",
    molecularFormula: "C19H34ClN",
    molecularWeight: "311.94 g/mol",
    physicalForm: "Crystalline powder",
    synonyms: ["BTBAC", "Benzyltributylammonium chloride", "Tributylbenzylammonium chloride"],
    applications: [
      "Phase Transfer Catalysis",
      "Alkylation & Substitution Reactions",
      "Pharmaceutical Synthesis",
      "Polymer Chemistry",
    ],
    keywords: ["btbac", "benzyltributylammonium", "tributylbenzylammonium", "quaternary ammonium", "phase transfer catalyst", "ptc", "quat"],
    seo: {
      title: "Benzyl Tributyl Ammonium Chloride | CAS 23616-79-7",
      description:
        "Benzyl tributyl ammonium chloride (BTBAC, CAS 23616-79-7), a lipophilic phase transfer catalyst, supplied from Ahmedabad, India. Request a quotation.",
    },
  },
  {
    slug: "phenyl-trimethyl-ammonium-chloride",
    name: "Phenyl Trimethyl Ammonium Chloride",
    category: "phase-transfer-catalysts",
    summary: "Aryl quaternary ammonium salt used as a phase transfer catalyst and synthesis reagent.",
    overview:
      "Phenyl trimethyl ammonium chloride (PTMAC), also known as N,N,N-trimethylanilinium chloride, is a quaternary ammonium salt used in organic synthesis as a phase transfer catalyst and as a reagent. Assay, moisture limit and packing are confirmed against each enquiry.",
    casNumber: "138-24-9",
    molecularFormula: "C9H14ClN",
    molecularWeight: "171.67 g/mol",
    physicalForm: "Crystalline powder",
    synonyms: ["PTMAC", "N,N,N-Trimethylanilinium chloride", "Trimethylphenylammonium chloride"],
    applications: ["Phase Transfer Catalysis", "Organic Synthesis", "Pharmaceutical Synthesis", "Laboratory & Research"],
    keywords: ["ptmac", "trimethylanilinium", "trimethylphenylammonium", "quaternary ammonium", "phase transfer catalyst", "ptc", "quat"],
    technicalNote:
      "General information: phenyl trimethyl ammonium chloride is known to be hygroscopic and is normally kept in tightly closed containers away from moisture. This is general chemistry context about the substance and is not a statement about a specific grade or assay of material supplied by Sheetal Aromatics.",
    seo: {
      title: "Phenyl Trimethyl Ammonium Chloride | CAS 138-24-9",
      description:
        "Phenyl trimethyl ammonium chloride (PTMAC, CAS 138-24-9) for phase transfer catalysis and organic synthesis. Ahmedabad, India — request a quotation.",
    },
  },
  {
    slug: "benzyl-triphenyl-phosphonium-chloride",
    name: "Benzyl Triphenyl Phosphonium Chloride",
    category: "phase-transfer-catalysts",
    summary: "Quaternary phosphonium salt used as a Wittig reagent precursor, catalyst and curing accelerator.",
    overview:
      "Benzyl triphenyl phosphonium chloride (BTPPC) is a quaternary phosphonium salt. It is the precursor to the benzylidene ylide used in Wittig olefination, is used as a phase transfer catalyst, and is widely used as an accelerator in the curing of fluoroelastomers. Assay and packing are confirmed against each enquiry.",
    casNumber: "1100-88-5",
    molecularFormula: "C25H22ClP",
    molecularWeight: "388.87 g/mol",
    physicalForm: "Crystalline powder",
    synonyms: ["BTPPC", "Benzyltriphenylphosphonium chloride", "(Phenylmethyl)triphenylphosphonium chloride"],
    applications: [
      "Wittig Reaction Reagent",
      "Phase Transfer Catalysis",
      "Fluoroelastomer Curing Accelerator",
      "Pharmaceutical Synthesis",
      "Fine Chemical Manufacturing",
    ],
    keywords: ["btppc", "benzyltriphenylphosphonium", "phosphonium salt", "wittig", "fluoroelastomer", "phase transfer catalyst", "ptc"],
    seo: {
      title: "BTPPC (Benzyl Triphenyl Phosphonium Chloride) CAS 1100-88-5",
      description:
        "Benzyl triphenyl phosphonium chloride (BTPPC, CAS 1100-88-5) for Wittig reactions, phase transfer catalysis and FKM curing. Ahmedabad, India.",
    },
  },
  {
    slug: "butyl-triphenyl-phosphonium-chloride",
    name: "Butyl Triphenyl Phosphonium Chloride",
    category: "phase-transfer-catalysts",
    summary: "Quaternary phosphonium salt used as a Wittig reagent precursor and phase transfer catalyst.",
    overview:
      "Butyl triphenyl phosphonium chloride is a quaternary phosphonium salt used as the precursor to the butylidene ylide in Wittig olefination, as a phase transfer catalyst, and as a catalyst in polymer and resin chemistry. Assay and packing are confirmed against each enquiry.",
    casNumber: "13371-17-0",
    molecularFormula: "C22H24ClP",
    molecularWeight: "354.86 g/mol",
    physicalForm: "Crystalline powder",
    synonyms: ["Butyltriphenylphosphonium chloride", "n-Butyltriphenylphosphonium chloride"],
    applications: ["Wittig Reaction Reagent", "Phase Transfer Catalysis", "Polymer & Resin Chemistry", "Fine Chemical Manufacturing"],
    keywords: ["butyltriphenylphosphonium", "phosphonium salt", "wittig", "phase transfer catalyst", "ptc"],
    seo: {
      title: "Butyl Triphenyl Phosphonium Chloride CAS 13371-17-0 Supplier",
      description:
        "Butyl triphenyl phosphonium chloride (CAS 13371-17-0) for Wittig reactions, phase transfer catalysis and polymer work. Ahmedabad, India — request a quotation.",
    },
  },
  {
    slug: "ethyl-triphenyl-phosphonium-bromide",
    name: "Ethyl Triphenyl Phosphonium Bromide",
    category: "phase-transfer-catalysts",
    summary: "Quaternary phosphonium salt used as a Wittig olefination reagent and phase transfer catalyst.",
    overview:
      "Ethyl triphenyl phosphonium bromide (ETPPB) is an organophosphorus quaternary salt widely used as the precursor to the ethylidene ylide in Wittig reactions, converting aldehydes and ketones into alkenes. It also serves as an effective phase transfer catalyst in organic synthesis and as an accelerator or curing catalyst in epoxy resins and powder coatings. Specification, assay and packaging are confirmed per enquiry.",
    casNumber: "1530-32-1",
    molecularFormula: "C20H20BrP",
    molecularWeight: "371.25 g/mol",
    typicalGrade: "99%+",
    physicalForm: "Crystalline powder",
    appearance: "White to off-white crystalline powder",
    meltingPoint: "203–208 °C",
    synonyms: ["ETPPB", "Ethyltriphenylphosphonium bromide", "(Ethyl)triphenylphosphonium bromide"],
    applications: [
      "Wittig Reaction Reagent",
      "Phase Transfer Catalysis",
      "Pharmaceutical Synthesis",
      "Epoxy Resin & Polymer Chemistry",
      "Fine Chemical Manufacturing",
    ],
    keywords: ["etppb", "ethyltriphenylphosphonium", "phosphonium salt", "wittig", "phase transfer catalyst", "ptc"],
    technicalNote:
      "General information: ethyl triphenyl phosphonium bromide is hygroscopic and should be stored in tightly sealed containers in a cool, dry place under an inert atmosphere where possible. This is general chemistry context and not a statement regarding a specific grade supplied by Sheetal Aromatics.",
    seo: {
      title: "Ethyl Triphenyl Phosphonium Bromide | CAS 1530-32-1",
      description:
        "Ethyl triphenyl phosphonium bromide (CAS 1530-32-1) for Wittig reactions, phase transfer catalysis and epoxy systems. Ahmedabad, India — request a quotation.",
    },
  },
  {
    slug: "ethyl-triphenyl-phosphonium-iodide",
    name: "Ethyl Triphenyl Phosphonium Iodide",
    category: "phase-transfer-catalysts",
    summary: "Quaternary phosphonium iodide used as a Wittig reagent precursor and catalyst in resin curing.",
    overview:
      "Ethyl triphenyl phosphonium iodide is a quaternary phosphonium salt used in organic synthesis, notably in Wittig olefination reactions, and as an active catalyst and promoter in the curing and advancement of phenolic and epoxy resins. Moisture limits, assay and packaging are confirmed against customer enquiry.",
    casNumber: "4736-60-1",
    molecularFormula: "C20H20IP",
    molecularWeight: "418.25 g/mol",
    typicalGrade: "99%+",
    physicalForm: "Crystalline powder",
    appearance: "White to off-white crystalline powder",
    meltingPoint: "161–166 °C",
    synonyms: ["ETPPI", "Ethyltriphenylphosphonium iodide", "(Ethyl)triphenylphosphonium iodide"],
    applications: [
      "Wittig Reaction Reagent",
      "Phase Transfer Catalysis",
      "Phenolic & Epoxy Resin Curing",
      "Organic Synthesis",
    ],
    keywords: ["etppi", "ethyltriphenylphosphonium", "phosphonium iodide", "wittig", "phase transfer catalyst", "ptc"],
    technicalNote:
      "General information: ethyl triphenyl phosphonium iodide is light-sensitive and hygroscopic; standard practice requires storage in light-resistant, sealed containers under dry conditions. This is general scientific context about the substance.",
    seo: {
      title: "Ethyl Triphenyl Phosphonium Iodide | CAS 4736-60-1",
      description:
        "Ethyl triphenyl phosphonium iodide (CAS 4736-60-1) for Wittig olefination and resin curing catalysis. Ahmedabad, India — request a quotation.",
    },
  },
  {
    slug: "methyl-triphenyl-phosphonium-bromide",
    name: "Methyl Triphenyl Phosphonium Bromide",
    category: "phase-transfer-catalysts",
    summary: "Key precursor to methylenetriphenylphosphorane for Wittig methylenation of carbonyl compounds.",
    overview:
      "Methyl triphenyl phosphonium bromide (MTPPB) is one of the most widely used quaternary phosphonium salts in synthetic organic chemistry. It serves as the direct precursor to the methylidene ylide in Wittig methylenation reactions, converting aldehydes and ketones into terminal alkenes. It also functions as a cationic phase transfer catalyst and building block in pharmaceutical synthesis. Grade, assay and packaging confirmed upon enquiry.",
    casNumber: "1779-49-3",
    molecularFormula: "C19H18BrP",
    molecularWeight: "357.22 g/mol",
    typicalGrade: "99%+",
    physicalForm: "Crystalline powder",
    appearance: "White to off-white crystalline powder",
    meltingPoint: "230–235 °C",
    synonyms: ["MTPPB", "Methyltriphenylphosphonium bromide", "(Methyl)triphenylphosphonium bromide"],
    applications: [
      "Wittig Methylenation",
      "Phase Transfer Catalysis",
      "Pharmaceutical Synthesis",
      "Organic Synthesis",
    ],
    keywords: ["mtppb", "methyltriphenylphosphonium", "wittig methylenation", "phosphonium salt", "phase transfer catalyst", "ptc"],
    technicalNote:
      "General information: methyl triphenyl phosphonium bromide is moderately hygroscopic and sensitive to humidity. Material is kept in tightly closed containers in a dry, ventilated area. This note provides general chemical context.",
    seo: {
      title: "MTPPB (Methyl Triphenyl Phosphonium Bromide) CAS 1779-49-3",
      description:
        "Methyl triphenyl phosphonium bromide (MTPPB, CAS 1779-49-3) for Wittig methylenation and phase transfer catalysis. Ahmedabad, India — request a quotation.",
    },
  },
  {
    slug: "methoxymethyl-triphenyl-phosphonium-chloride",
    name: "Methoxymethyl Triphenyl Phosphonium Chloride",
    category: "phase-transfer-catalysts",
    summary: "Wittig reagent precursor for one-carbon aldehyde homologation and stereoselective alkene synthesis.",
    overview:
      "Methoxymethyl triphenyl phosphonium chloride is a versatile phosphonium salt used extensively in organic synthesis as a Wittig reagent for carbonyl homologation. Reaction with aldehydes and ketones generates methoxyalkenes (enol ethers) that hydrolyze directly to the homologated aldehydes. It is an essential reagent in the total synthesis of natural products, pharmaceuticals and fine chemicals. Assay and packaging confirmed per enquiry.",
    casNumber: "4009-98-7",
    molecularFormula: "C20H20ClOP",
    molecularWeight: "342.80 g/mol",
    typicalGrade: "98%+",
    physicalForm: "Crystalline powder",
    appearance: "White to pale yellow crystalline powder",
    meltingPoint: "185–195 °C (dec.)",
    synonyms: ["MMPPC", "MTPC", "(Methoxymethyl)triphenylphosphonium chloride", "Triphenyl(methoxymethyl)phosphonium chloride"],
    applications: [
      "Wittig Homologation",
      "Carbonyl Homologation to Aldehydes",
      "Pharmaceutical Synthesis",
      "Phase Transfer Catalysis",
    ],
    keywords: ["methoxymethyltriphenylphosphonium", "mmppc", "wittig homologation", "aldehyde synthesis", "phosphonium salt", "ptc"],
    technicalNote:
      "General information: methoxymethyl triphenyl phosphonium chloride is hygroscopic and may decompose if exposed to excessive moisture or heat. Stored under dry conditions. This represents general scientific information.",
    seo: {
      title: "Methoxymethyl Triphenyl Phosphonium Chloride CAS 4009-98-7",
      description:
        "Methoxymethyl triphenyl phosphonium chloride (CAS 4009-98-7) for Wittig homologation and fine chemical synthesis. Ahmedabad, India.",
    },
  },
  {
    slug: "tetrabutyl-ammonium-bromide",
    name: "Tetrabutyl Ammonium Bromide",
    category: "phase-transfer-catalysts",
    summary: "TBAB — the benchmark quaternary ammonium phase transfer catalyst for biphasic organic transformations.",
    overview:
      "Tetrabutyl ammonium bromide (TBAB) is among the most widely used and versatile phase transfer catalysts in commercial and laboratory organic synthesis. Its lipophilic tetrabutyl chains enable rapid migration of anions across aqueous-organic interfaces, accelerating alkylations, oxidations, reductions, nucleophilic substitutions and Heck reactions. It also serves as a molten salt ionic liquid medium. Assay, moisture limit and packaging are confirmed against enquiry.",
    casNumber: "1643-19-2",
    molecularFormula: "C16H36BrN",
    molecularWeight: "322.37 g/mol",
    typicalGrade: "99%+",
    physicalForm: "Crystalline powder",
    appearance: "White crystalline powder",
    meltingPoint: "103–106 °C",
    synonyms: ["TBAB", "Tetrabutylammonium bromide", "Tetra-n-butylammonium bromide"],
    applications: [
      "Phase Transfer Catalysis",
      "Alkylation Reactions",
      "Pharmaceutical Synthesis",
      "Agrochemical Synthesis",
      "Ionic Liquid Precursor",
    ],
    keywords: ["tbab", "tetrabutylammonium bromide", "quaternary ammonium", "phase transfer catalyst", "ptc", "quat"],
    technicalNote:
      "General information: TBAB is hygroscopic and deliquescent in humid atmospheres; storage in tightly closed containers in a cool, dry area is standard industry practice. This note provides general chemical context.",
    seo: {
      title: "TBAB (Tetrabutyl Ammonium Bromide) CAS 1643-19-2 Exporter",
      description:
        "Tetrabutyl ammonium bromide (TBAB, CAS 1643-19-2), high-purity phase transfer catalyst for synthesis and industry. Ahmedabad, India — request a quotation.",
    },
  },
  {
    slug: "tetrabutyl-ammonium-fluoride",
    name: "Tetrabutyl Ammonium Fluoride",
    category: "phase-transfer-catalysts",
    summary: "TBAF — a widely used fluoride source for silyl ether deprotection and phase transfer reactions.",
    overview:
      "Tetrabutyl ammonium fluoride (TBAF) is a standard reagent in organic and medicinal chemistry, widely used for cleaving silyl protecting groups (such as TBS, TBDPS, TMS and TIPS) under mild conditions. It is also used as a nucleophilic fluoride source, a mild base in carbon-carbon bond forming reactions, and as a phase transfer catalyst. Form (hydrate/solution), assay and packaging are confirmed against each enquiry.",
    casNumber: "429-41-4",
    molecularFormula: "C16H36FN",
    molecularWeight: "261.46 g/mol",
    typicalGrade: "98%+",
    physicalForm: "Crystalline solid",
    appearance: "White to off-white crystalline solid",
    meltingPoint: "62–63 °C",
    synonyms: ["TBAF", "Tetrabutylammonium fluoride", "Tetra-n-butylammonium fluoride"],
    applications: [
      "Silyl Ether Deprotection",
      "Fluorination Reagent",
      "Phase Transfer Catalysis",
      "Mild Base for Condensations",
      "Polymer Chemistry",
    ],
    keywords: ["tbaf", "tetrabutylammonium fluoride", "deprotection", "silyl ether", "fluoride source", "phase transfer catalyst", "ptc"],
    technicalNote:
      "General information: TBAF is extremely hygroscopic and typically supplied as a trihydrate or solution in THF to prevent decomposition. Avoid skin and eye contact. This is general chemical context.",
    seo: {
      title: "TBAF (Tetrabutyl Ammonium Fluoride) CAS 429-41-4 Supplier",
      description:
        "Tetrabutyl ammonium fluoride (TBAF, CAS 429-41-4) for silyl deprotection and organic synthesis. Ahmedabad, India — request a quotation.",
    },
  },
  {
    slug: "tetrabutyl-ammonium-hydrogen-sulphate",
    name: "Tetrabutyl Ammonium Hydrogen Sulphate",
    category: "phase-transfer-catalysts",
    summary: "TBAHS — quaternary ammonium phase transfer catalyst and widely used ion-pair chromatography reagent.",
    overview:
      "Tetrabutyl ammonium hydrogen sulphate (TBAHS, tetrabutylammonium bisulfate) is a versatile quaternary ammonium salt used as an efficient phase transfer catalyst in biphasic alkylations, oxidations and esterifications. Because of its lipophilic cation and acidic bisulfate anion, it is also widely employed as an ion-pairing reagent in reverse-phase HPLC and chromatography. Assay, purity grade and packing confirmed upon enquiry.",
    casNumber: "32503-27-8",
    molecularFormula: "C16H37NO4S",
    molecularWeight: "339.54 g/mol",
    typicalGrade: "99%+",
    physicalForm: "Crystalline powder",
    appearance: "White crystalline powder",
    meltingPoint: "169–173 °C",
    synonyms: ["TBAHS", "Tetrabutylammonium hydrogen sulfate", "Tetrabutylammonium bisulfate"],
    applications: [
      "Phase Transfer Catalysis",
      "Ion-Pair Chromatography",
      "Alkylation & Acylation Reactions",
      "Pharmaceutical Synthesis",
    ],
    keywords: ["tbahs", "tetrabutylammonium hydrogen sulphate", "tetrabutylammonium bisulfate", "ion pair chromatography", "phase transfer catalyst", "ptc"],
    technicalNote:
      "General information: TBAHS is hygroscopic and forms acidic aqueous solutions (pH ~1-2). Stored in tightly sealed containers protected from atmospheric moisture. This provides general chemistry context.",
    seo: {
      title: "TBAHS (Tetrabutyl Ammonium Hydrogen Sulphate) CAS 32503-27-8",
      description:
        "Tetrabutyl ammonium hydrogen sulphate (TBAHS, CAS 32503-27-8) for phase transfer catalysis and HPLC ion-pairing. Ahmedabad, India — request a quote.",
    },
  },
  {
    slug: "tetrabutyl-ammonium-iodide",
    name: "Tetrabutyl Ammonium Iodide",
    category: "phase-transfer-catalysts",
    summary: "TBAI — quaternary ammonium iodide catalyst for enhanced nucleophilic substitutions and cross-coupling.",
    overview:
      "Tetrabutyl ammonium iodide (TBAI) is a quaternary ammonium phase transfer catalyst that combines the phase-shuttling capabilities of the tetrabutylammonium cation with the nucleophilic catalytic enhancement of the iodide anion. In substitution reactions, catalytic TBAI in situ generates reactive alkyl iodides from less reactive alkyl chlorides or bromides, dramatically speeding up reactions. Specification, purity and packaging confirmed against enquiry.",
    casNumber: "311-28-4",
    molecularFormula: "C16H36IN",
    molecularWeight: "369.37 g/mol",
    typicalGrade: "99%+",
    physicalForm: "Crystalline powder",
    appearance: "White to light yellow crystalline powder",
    meltingPoint: "144–147 °C",
    synonyms: ["TBAI", "Tetrabutylammonium iodide", "Tetra-n-butylammonium iodide"],
    applications: [
      "Phase Transfer Catalysis",
      "Nucleophilic Substitution",
      "Etherification & Esterification",
      "Electrolyte & Analytical Reagent",
    ],
    keywords: ["tbai", "tetrabutylammonium iodide", "phase transfer catalyst", "quaternary ammonium", "nucleophilic substitution", "ptc"],
    technicalNote:
      "General information: TBAI is sensitive to light and moisture; prolonged exposure to air/light can cause discoloration due to trace iodine liberation. Stored in opaque, airtight containers. This is general chemistry context.",
    seo: {
      title: "Tetrabutyl Ammonium Iodide (TBAI) | CAS 311-28-4",
      description:
        "Tetrabutyl ammonium iodide (TBAI, CAS 311-28-4) for nucleophilic substitution and phase transfer catalysis. Ahmedabad, India — request a quotation.",
    },
  },
  {
    slug: "tetraethyl-ammonium-bromide",
    name: "Tetraethyl Ammonium Bromide",
    category: "phase-transfer-catalysts",
    summary: "TEAB — compact quaternary ammonium bromide catalyst for organic synthesis and electrochemical applications.",
    overview:
      "Tetraethyl ammonium bromide (TEAB) is a water-soluble quaternary ammonium salt used as a phase transfer catalyst in organic synthesis and as a source of tetraethylammonium ions in chemical and electrochemical processes. It facilitates biphasic halogenations, substitutions and condensations, and serves as a supporting electrolyte. Assay and packaging confirmed against each customer enquiry.",
    casNumber: "71-91-0",
    molecularFormula: "C8H20BrN",
    molecularWeight: "210.16 g/mol",
    typicalGrade: "99%+",
    physicalForm: "Crystalline powder",
    appearance: "White to off-white crystalline powder",
    meltingPoint: "284–286 °C (dec.)",
    synonyms: ["TEAB", "Tetraethylammonium bromide"],
    applications: [
      "Phase Transfer Catalysis",
      "Organic Synthesis",
      "Electrolyte in Electrochemistry",
      "Pharmaceutical Intermediates",
    ],
    keywords: ["teab", "tetraethylammonium bromide", "quaternary ammonium", "phase transfer catalyst", "ptc"],
    technicalNote:
      "General information: TEAB is hygroscopic and decomposes at elevated temperatures near its melting point. Standard storage requires tightly closed containers in a dry, ventilated area. This note reflects general scientific literature.",
    seo: {
      title: "Tetraethyl Ammonium Bromide (TEAB) | CAS 71-91-0",
      description:
        "Tetraethyl ammonium bromide (TEAB, CAS 71-91-0) for phase transfer catalysis and electrochemical synthesis. Ahmedabad, India — request a quotation.",
    },
  },
  {
    slug: "tetraethyl-ammonium-tetrafluoroborate",
    name: "Tetraethyl Ammonium Tetrafluoro Borate",
    category: "phase-transfer-catalysts",
    summary: "TEABF4 — high-conductivity quaternary ammonium electrolyte salt for supercapacitors and electro-synthesis.",
    overview:
      "Tetraethyl ammonium tetrafluoroborate (TEABF4) is a quaternary ammonium salt known for its wide electrochemical stability window, high ionic conductivity and wide temperature tolerance. It is a widely used electrolyte salt in double-layer electric capacitors (supercapacitors), lithium-ion battery research, and electrochemical synthesis, as well as a phase transfer reagent and ionic material. Assay, water content and packing confirmed upon enquiry.",
    casNumber: "429-06-1",
    molecularFormula: "C8H20BF4N",
    molecularWeight: "217.06 g/mol",
    typicalGrade: "99%+",
    physicalForm: "Crystalline powder",
    appearance: "White crystalline powder",
    meltingPoint: "375–378 °C (dec.)",
    synonyms: ["TEABF4", "Tetraethylammonium tetrafluoroborate", "Tetraethylammonium fluoborate", "Tetraethyl ammonium tetrafluoro borate"],
    applications: [
      "Supercapacitor Electrolyte",
      "Electrochemical Synthesis",
      "Phase Transfer & Ionic Media",
      "Energy Storage Materials",
      "Organic Synthesis",
    ],
    keywords: ["teabf4", "tetraethylammonium tetrafluoroborate", "electrolyte", "supercapacitor", "phase transfer catalyst", "ptc"],
    technicalNote:
      "General information: TEABF4 for electrochemical applications is typically controlled for ultra-low moisture and trace halide content. Stored in tightly sealed containers under dry conditions. This provides general chemical context.",
    seo: {
      title: "TEABF4 (Tetraethyl Ammonium Tetrafluoroborate) CAS 429-06-1",
      description:
        "Tetraethyl ammonium tetrafluoroborate (TEABF4, CAS 429-06-1) for supercapacitors and electrochemical applications. Ahmedabad, India.",
    },
  },
  /* --------------------------- Food & Pharma Ingredients ---------------- */
  {
    slug: "sodium-benzoate",
    name: "Sodium Benzoate",
    category: "food-pharma-ingredients",
    summary: "Widely used preservative (E211) for acidic foods, beverages, pharmaceuticals and personal care.",
    overview:
      "Sodium benzoate is the sodium salt of benzoic acid and one of the most widely used preservatives in acidic foods and beverages, sauces, pickles, syrups and liquid pharmaceutical and personal-care formulations. Grade (food, pharma or technical), form and documentation are confirmed against each enquiry.",
    casNumber: "532-32-1",
    molecularFormula: "C7H5NaO2",
    molecularWeight: "144.10 g/mol",
    physicalForm: "Powder / Granules",
    synonyms: ["E211", "Benzoic acid sodium salt", "Sodium benzenecarboxylate"],
    applications: [
      "Food & Beverage Preservation",
      "Pharmaceutical Formulation",
      "Cosmetics & Personal Care",
      "Industrial Corrosion Inhibition",
    ],
    keywords: ["sodium benzoate", "e211", "preservative", "food grade", "benzoate", "sodium benzoate supplier gujarat"],
    forms: ["Powder", "Granules"],
    faqs: [
      {
        question: "What is sodium benzoate used for?",
        answer:
          "Sodium benzoate (E211) preserves acidic foods and beverages such as soft drinks, sauces, pickles and syrups. It is also used in liquid pharmaceutical and personal-care formulations, and as a corrosion inhibitor in some industrial products.",
      },
      {
        question: "At what pH does sodium benzoate work best?",
        answer:
          "Sodium benzoate works mainly through undissociated benzoic acid, so it is most effective in acidic products, roughly pH 4.5 and below. Above that, much more is needed for the same effect.",
      },
      {
        question: "Should I buy sodium benzoate powder or granules?",
        answer:
          "Both are the same substance. Granules make less dust and flow well in dosing equipment, while powder disperses and dissolves quickly. Tell us how you dose it and we will confirm which form is available.",
      },
      {
        question: "Sodium benzoate or potassium sorbate: which should I use?",
        answer:
          "It depends mainly on the pH of your product. Sodium benzoate suits acidic products up to about pH 4.5, while potassium sorbate stays effective up to about pH 6.5. Our food preservatives guide compares them in detail.",
      },
    ],
    technicalNote:
      "General information: sodium benzoate acts through undissociated benzoic acid, so it is most effective in acidic products (roughly pH 4.5 and below). Permitted uses and limits in food are set by the regulations of each market, such as FSSAI in India. This is general context about the substance, not a statement about a specific grade supplied by Sheetal Aromatics.",
    seo: {
      title: "Sodium Benzoate (E211) CAS 532-32-1 Supplier & Exporter",
      description:
        "Sodium benzoate (E211, CAS 532-32-1) for food, beverage, pharma and personal-care preservation. Supplier in Ahmedabad, Gujarat — request a quote.",
    },
  },
  {
    slug: "potassium-sorbate",
    name: "Potassium Sorbate",
    category: "food-pharma-ingredients",
    summary: "Mould and yeast inhibitor (E202) for bakery, dairy, beverages, wine and personal care.",
    overview:
      "Potassium sorbate is the potassium salt of sorbic acid, used to inhibit moulds and yeasts in baked goods, cheese, beverages, wine, dried fruit and cosmetic formulations. Grade, form (granular or powder) and documentation are confirmed against each enquiry.",
    casNumber: "24634-61-5",
    molecularFormula: "C6H7KO2",
    molecularWeight: "150.22 g/mol",
    physicalForm: "Granules / Powder",
    synonyms: ["E202", "Sorbic acid potassium salt", "Potassium (E,E)-hexa-2,4-dienoate"],
    applications: ["Food & Beverage Preservation", "Bakery & Dairy", "Wine & Beverages", "Cosmetics & Personal Care"],
    keywords: ["potassium sorbate", "e202", "sorbate", "preservative", "mould inhibitor", "potassium sorbate supplier india"],
    forms: ["Granules", "Powder"],
    faqs: [
      {
        question: "What is potassium sorbate used for?",
        answer:
          "Potassium sorbate (E202) inhibits moulds and yeasts in baked goods, cheese, beverages, wine, dried fruit and cosmetic formulations.",
      },
      {
        question: "What is the CAS number of potassium sorbate?",
        answer:
          "The CAS number of potassium sorbate is 24634-61-5. Its molecular formula is C6H7KO2 and its molecular weight is 150.22 g/mol.",
      },
      {
        question: "Up to what pH is potassium sorbate effective?",
        answer:
          "Sorbates remain effective up to roughly pH 6.5, higher than benzoates. That is why potassium sorbate is common in bakery, dairy and other less acidic products.",
      },
      {
        question: "Do you supply potassium sorbate as granules or powder?",
        answer:
          "Both forms are traded. Granules are the more common choice in food manufacturing because they flow well and make less dust. State the form and grade you need in your enquiry.",
      },
    ],
    technicalNote:
      "General information: sorbates remain effective up to a higher pH than benzoates (roughly pH 6.5), which is why they are common in bakery and dairy. Permitted uses and limits are set by each market's food regulations. This is general context about the substance, not a statement about a specific grade supplied by Sheetal Aromatics.",
    seo: {
      title: "Potassium Sorbate (E202) CAS 24634-61-5 Exporter, India",
      description:
        "Potassium sorbate (E202, CAS 24634-61-5), a mould and yeast inhibitor for bakery, dairy, beverages and cosmetics. Ahmedabad, India — request a quote.",
    },
  },
  {
    slug: "calcium-propionate",
    name: "Calcium Propionate",
    category: "food-pharma-ingredients",
    summary: "Mould inhibitor (E282) used mainly in bread and bakery products, and in animal feed.",
    overview:
      "Calcium propionate is the calcium salt of propionic acid and the standard mould inhibitor in bread and other yeast-raised bakery products, where it does not interfere with fermentation. It is also used in processed foods and animal feed. Grade and documentation are confirmed against each enquiry.",
    casNumber: "4075-81-4",
    molecularFormula: "C6H10CaO4",
    molecularWeight: "186.22 g/mol",
    physicalForm: "Powder",
    synonyms: ["E282", "Calcium dipropionate", "Propanoic acid calcium salt"],
    applications: ["Bakery Preservation", "Processed Foods", "Animal Feed", "Dairy Products"],
    keywords: ["calcium propionate", "e282", "bakery preservative", "mould inhibitor", "propionate", "calcium propionate supplier gujarat"],
    forms: ["Powder"],
    faqs: [
      {
        question: "What is calcium propionate used for?",
        answer:
          "Calcium propionate (E282) is the standard mould inhibitor in bread and other yeast-raised bakery products. It is also used in some processed foods and in animal feed.",
      },
      {
        question: "Why is calcium propionate used in bread instead of sorbate?",
        answer:
          "Sorbates can slow yeast, so they work against fermentation in yeast-raised dough. Calcium propionate inhibits mould with little effect on yeast, which is why bakers use it for bread.",
      },
      {
        question: "What is the CAS number of calcium propionate?",
        answer:
          "The CAS number of calcium propionate is 4075-81-4, and its food additive number is E282. Its molecular formula is C6H10CaO4.",
      },
      {
        question: "What documents should I ask for when buying food-grade calcium propionate?",
        answer:
          "Food use is governed by the regulations of your market, such as FSSAI in India. State the grade and the documents you need, typically a certificate of analysis and any food-grade declarations, and we will confirm what is available for your order.",
      },
    ],
    seo: {
      title: "Calcium Propionate (E282) CAS 4075-81-4 Supplier & Exporter",
      description:
        "Calcium propionate (E282, CAS 4075-81-4), the bakery mould inhibitor for bread, processed foods and feed. Supplier in Ahmedabad, Gujarat — request a quote.",
    },
  },
  {
    slug: "sorbitol-70-solution",
    name: "Sorbitol 70% Solution",
    category: "food-pharma-ingredients",
    summary: "Aqueous sorbitol solution used as a humectant, sweetener and excipient in pharma, oral care and food.",
    overview:
      "Sorbitol 70% solution is an aqueous solution of the sugar alcohol D-sorbitol, used as a humectant and bodying agent in toothpaste, as a sweetener and stabiliser in confectionery and food, and as an excipient in syrups and other liquid pharmaceutical formulations. Crystallising and non-crystallising grades are both traded — please state which you require, with the pharmacopoeia or food standard you work to.",
    casNumber: "50-70-4",
    molecularFormula: "C6H14O6",
    molecularWeight: "182.17 g/mol",
    typicalGrade: "70% solution",
    physicalForm: "Liquid (aqueous solution)",
    synonyms: ["Sorbitol solution 70%", "D-Sorbitol", "D-Glucitol", "E420"],
    applications: ["Pharmaceutical Excipient", "Oral Care & Toothpaste", "Food & Confectionery", "Cosmetics & Personal Care"],
    keywords: ["sorbitol", "sorbitol 70", "sorbitol 70% solution", "e420", "humectant", "excipient", "sorbitol supplier ahmedabad"],
    forms: ["Liquid (70% aqueous solution)"],
    faqs: [
      {
        question: "What is sorbitol 70% solution used for?",
        answer:
          "It is used as a humectant and bodying agent in toothpaste, a sweetener and stabiliser in confectionery and food, an excipient in syrups and other liquid medicines, and a humectant in cosmetics.",
      },
      {
        question: "What is the difference between crystallising and non-crystallising sorbitol 70%?",
        answer:
          "Crystallising sorbitol 70% is essentially pure sorbitol in water. Non-crystallising grades also contain other polyols that stop sorbitol crystallising out, which matters in syrups and toothpaste. State the grade and pharmacopoeia you need.",
      },
      {
        question: "What does CAS 50-70-4 refer to?",
        answer:
          "CAS 50-70-4 is the identifier for sorbitol itself. Sorbitol 70% solution is sorbitol dissolved in water at 70%, so the CAS number, formula and molecular weight describe the dissolved substance.",
      },
      {
        question: "Is sorbitol 70% solution the same as E420?",
        answer:
          "E420 is the food additive number for sorbitol: E420(i) covers sorbitol and E420(ii) covers sorbitol syrup. Which applies depends on the grade and on your market's labelling rules.",
      },
    ],
    technicalNote:
      "General information: the CAS number, formula and molecular weight shown refer to sorbitol itself; the 70% product is its aqueous solution. This is general context about the substance, not a statement about a specific grade supplied by Sheetal Aromatics.",
    seo: {
      title: "Sorbitol 70% Solution CAS 50-70-4 Supplier & Exporter",
      description:
        "Sorbitol 70% solution (CAS 50-70-4) for pharmaceutical syrups, toothpaste, food and personal care. Supplier in Ahmedabad, India — request a quote.",
    },
  },
  /* ------------------------------ Specialty Chemicals ------------------- */
  {
    slug: "denatonium-benzoate",
    name: "Denatonium Benzoate",
    category: "specialty-chemicals",
    summary:
      "Bittering agent that discourages accidental ingestion — supplied as powder, granules or solution in PEG, ethanol or methanol.",
    overview:
      "Denatonium benzoate is a quaternary ammonium salt and one of the most bitter substances known. Added at very low concentrations, it makes a product taste unpleasant, which discourages accidental swallowing of antifreeze, methanol-containing fluids, solvent-based paints, nail polish removers and other hazardous household liquids. It is also used in denatured alcohol, nail-biting and thumb-sucking deterrents, and bitter animal-repellent products. We supply it as powder, granules and ready-to-use solutions, in standard and custom pack sizes.",
    casNumber: "3734-33-6",
    molecularFormula: "C28H34N2O3",
    molecularWeight: "446.58 g/mol",
    physicalForm: "Powder / Granules / Solution",
    appearance: "White crystalline powder (solid forms)",
    synonyms: [
      "Benzyldiethyl[(2,6-xylylcarbamoyl)methyl]ammonium benzoate",
      "Lidocaine benzyl benzoate",
    ],
    forms: ["Powder", "Granules", "Liquid solution"],
    packaging: [
      { form: "Powder", sizes: ["1 kg", "5 kg", "10 kg", "25 kg"] },
      { form: "Liquid solution", sizes: ["25 L", "35 L", "50 L", "200 L"] },
    ],
    solutionBases: ["PEG (polyethylene glycol)", "Ethanol", "Methanol"],
    applications: [
      "Industrial Bittering Agent",
      "Alcohol Denaturation",
      "Nail-Biting Deterrent Formulations",
      "Animal Repellent Formulations",
      "Household & Consumer Products",
    ],
    keywords: [
      "denatonium benzoate",
      "denatonium benzoate supplier",
      "3734-33-6",
      "bittering agent",
      "aversive agent",
      "denatonium benzoate powder",
      "denatonium benzoate solution",
      "denatonium benzoate exporter india",
    ],
    technicalNote:
      "General information: because it is so bitter, denatonium benzoate is used at very low levels, typically in parts per million. Its use as an alcohol denaturant and in consumer products is governed by the regulations of each market, including the approved formulas for denatured alcohol. This is general context about the substance, not a statement about a specific grade supplied by Sheetal Aromatics.",
    faqs: [
      {
        question: "What is denatonium benzoate?",
        answer:
          "Denatonium benzoate is a quaternary ammonium salt and one of the most bitter substances known. Manufacturers add it in very small amounts to make a product taste unpleasant, which discourages people, children and animals from swallowing it.",
      },
      {
        question: "What is the CAS number of denatonium benzoate?",
        answer:
          "The CAS number of denatonium benzoate is 3734-33-6. Its molecular formula is C28H34N2O3 and its molecular weight is about 446.6 g/mol.",
      },
      {
        question: "What is denatonium benzoate used for?",
        answer:
          "It is used as a bittering agent in antifreeze, methanol-containing products, solvent-based paints, nail polish removers and other hazardous household liquids; as a denaturant in some denatured alcohol formulations; in nail-biting and thumb-sucking deterrents; and in bitter animal-repellent products, for example for protecting vehicle wiring and surfaces.",
      },
      {
        question: "What forms of denatonium benzoate do you supply?",
        answer:
          "We supply denatonium benzoate as a powder, as granules and as a ready-to-use liquid solution. Tell us the form and, for solutions, the concentration you need, and we will confirm availability.",
      },
      {
        question: "Is denatonium benzoate available as a liquid solution, for example in PEG?",
        answer:
          "Yes. Solutions are available in a PEG (polyethylene glycol), ethanol or methanol base. Concentration and specification are confirmed against your enquiry.",
      },
      {
        question: "Which solution base should I choose?",
        answer:
          "The base is usually chosen to match the product it goes into: ethanol for alcohol-based products, methanol for methanol-containing fluids, and PEG where a non-volatile carrier is preferred. Share your formulation and we will confirm what is available.",
      },
      {
        question: "What packaging options are available?",
        answer:
          "Powder is packed in 1 kg, 5 kg, 10 kg and 25 kg sizes, and solutions in 25 L, 35 L, 50 L and 200 L sizes. Custom pack sizes and private labelling under your own brand are available on request.",
      },
      {
        question: "Do ethanol and methanol solutions ship as dangerous goods?",
        answer:
          "Yes. Solutions in ethanol or methanol are flammable liquids, so they are packed, labelled and shipped under dangerous-goods rules, which can affect freight options and cost. The transport classification for each form is confirmed on the safety data sheet for your order.",
      },
      {
        question: "Where can businesses source denatonium benzoate in India?",
        answer:
          "Sheetal Aromatics supplies denatonium benzoate from Ahmedabad, Gujarat, to buyers across India and for export. Send the form, base, concentration, quantity and destination through the quote form or WhatsApp, and we will respond with availability and a quotation.",
      },
    ],
    seo: {
      title: "Denatonium Benzoate CAS 3734-33-6 Supplier & Exporter",
      description:
        "Denatonium benzoate (CAS 3734-33-6) as powder, granules or solution in PEG, ethanol or methanol; 1–25 kg and 25–200 L packs. Supplier & exporter, India.",
    },
  },
  {
    slug: "activated-carbon",
    name: "Activated Carbon",
    category: "specialty-chemicals",
    visual: "powder",
    tone: "#1F1F1F",
    summary:
      "Porous carbon adsorbent for water treatment, decolourisation and gas purification, quoted to your grade, form and specification.",
    overview:
      "Activated carbon is a porous, predominantly carbon material made by steam or chemical activation of a raw material such as coconut shell, coal or wood, which creates a very large internal surface area. That network of pores adsorbs organic impurities, colour, odour and taste compounds from liquids and gases, and the carbon surface also removes residual chlorine from water. It is traded as powdered activated carbon (PAC), granular activated carbon (GAC) and extruded pellets, each suited to a different process. Grades are defined by raw material, particle size and adsorption measures such as iodine value and methylene blue value, so tell us your application and specification when you request a quote.",
    casNumber: "64365-11-3",
    altIdentifiers: [
      { propertyID: "CAS", value: "7440-44-0" },
      { propertyID: "EC number", value: "264-846-4" },
    ],
    sameAs: ["https://www.wikidata.org/wiki/Q190878", "https://en.wikipedia.org/wiki/Activated_carbon"],
    physicalForm: "Powder, granules or pellets (grade dependent)",
    appearance: "Black powder, granules or extruded pellets",
    odor: "Odourless",
    solubility: "Insoluble in water and organic solvents",
    storage:
      "Keep in closed bags or drums in a dry, well-ventilated area, away from moisture, strong oxidisers and sources of ignition, and away from solvents and odorous materials, whose vapours it adsorbs. Wet activated carbon removes oxygen from the air, so tanks, filters and vessels containing it need confined-space entry precautions.",
    synonyms: [
      "Activated charcoal",
      "Active carbon",
      "Powdered activated carbon (PAC)",
      "Granular activated carbon (GAC)",
    ],
    applications: [
      "Water & Wastewater Treatment",
      "Decolourisation & Purification",
      "Air & Gas Purification",
      "Food & Beverage Processing",
      "Pharmaceutical & Chemical Processing",
      "Gold Recovery",
    ],
    keywords: [
      "activated carbon",
      "activated charcoal",
      "activated carbon supplier india",
      "activated carbon exporter",
      "powdered activated carbon",
      "granular activated carbon",
      "coconut shell activated carbon",
      "pac",
      "gac",
      "64365-11-3",
      "7440-44-0",
    ],
    technicalNote:
      "General information: activated carbon is made either by steam (physical) activation of carbonised coconut shell, coal or wood, or by chemical activation, typically of wood with phosphoric acid. Besides iodine and methylene blue value, buyers commonly specify ash and moisture content, apparent density, particle size and, for granules and pellets, hardness. Sugar refiners also use the molasses number, a decolourisation measure linked to larger pores. Spent granular carbon can be thermally reactivated and reused. This is general context about the material, not a statement about a specific grade supplied by Sheetal Aromatics.",
    comparisons: [
      {
        caption: "Powdered, granular and pelletised activated carbon compared",
        columns: ["", "Powdered (PAC)", "Granular (GAC)", "Extruded pellets"],
        rows: [
          ["How it is used", "Dosed into the liquid, then settled or filtered out", "Packed into fixed-bed filters or columns", "Packed beds for gas and vapour"],
          ["Typical uses", "Batch decolourisation, seasonal water treatment", "Drinking and process water, effluent, gold recovery", "Air purification, odour and solvent vapour control"],
          ["What buyers specify", "Fineness, iodine or methylene blue value, moisture, ash, pH", "Mesh range (e.g. 8x30, 12x40), iodine value, hardness", "Pellet diameter, activity, hardness"],
          ["Reuse", "Usually used once", "Can be thermally reactivated", "Can be reactivated"],
        ],
      },
      {
        caption: "Activated carbon by raw material",
        columns: ["", "Coconut shell", "Coal", "Wood"],
        rows: [
          ["Pore structure", "Mainly small pores (micropores)", "Wide range of pore sizes", "Mainly larger pores"],
          ["Character", "Hard, low dust", "Versatile, durable", "Light, fast decolourising"],
          ["Typical uses", "Drinking water, gas purification, gold recovery", "Water and effluent treatment, decolourisation", "Decolourising syrups, oils and chemicals"],
        ],
      },
    ],
    faqs: [
      {
        question: "What is activated carbon used for?",
        answer:
          "Activated carbon removes dissolved organic contaminants, colour, taste and odour from water, liquids and gases by adsorption. Its main industrial uses are drinking-water and wastewater treatment, decolourising sugar syrups, edible oils and chemical or pharmaceutical process streams, air and gas purification, and recovering gold from cyanide leach solutions.",
      },
      {
        question: "Is activated charcoal the same as activated carbon?",
        answer:
          "Yes. The two names describe the same material and are used interchangeably. Activated carbon is the usual term in water treatment and industrial purchasing, while activated charcoal is more common for consumer products. Specify a grade by raw material, form and adsorption values rather than by name.",
      },
      {
        question: "What is the CAS number of activated carbon?",
        answer:
          "Activated carbon is listed under two CAS numbers, and both appear on safety data sheets: 64365-11-3 (activated carbon, EC 264-846-4) and 7440-44-0 (carbon). A CAS number does not define a grade, so specify the raw material, form and iodine value separately, and tell us which number your import paperwork needs.",
      },
      {
        question: "PAC or GAC: which activated carbon should I use?",
        answer:
          "Choose powdered activated carbon (PAC) for batch, intermittent or seasonal treatment: it is dosed straight into the liquid, needs little equipment and is filtered out after use. Choose granular activated carbon (GAC) for continuous treatment in a fixed-bed filter or column; it lasts longer and can be reactivated. Extruded pellets suit gas and vapour beds.",
      },
      {
        question: "What do iodine value and methylene blue value mean?",
        answer:
          "Iodine number, often called iodine value, is the milligrams of iodine adsorbed per gram of carbon, commonly tested to ASTM D4607. It reflects the small pores and is the usual activity measure. Methylene blue value reflects larger pores that adsorb colour bodies, so it matters most for decolourisation. It is unrelated to the iodine value of oils.",
      },
      {
        question: "Coconut shell or coal-based activated carbon: which should I choose?",
        answer:
          "Coconut-shell activated carbon is mainly microporous, hard and low in dust, which suits drinking water, gas purification and gold recovery. Coal- and wood-based carbons have a wider or larger pore range that often suits decolourisation of syrups, oils and chemicals. Tell us your application and we will suggest suitable grades.",
      },
      {
        question: "Which activated carbon is used for gold recovery?",
        answer:
          "Carbon-in-pulp and carbon-in-leach gold circuits generally use hard granular coconut-shell activated carbon, because it resists abrasion and adsorbs the gold-cyanide complex well. Mesh ranges such as 6x12 or 8x16 are common. State your mesh, hardness and activity requirements in your enquiry.",
      },
      {
        question: "What should I specify when requesting a quote for activated carbon?",
        answer:
          "State the raw material, the form and particle size (a mesh range such as 8x30 or 12x40 for granules, or a fineness for powder) and the minimum iodine or methylene blue value. Add limits for moisture, ash and pH, hardness for granules and pellets, the end use, any standard you work to (such as AWWA B604 or B600), the quantity, packing and destination port.",
      },
      {
        question: "What is the price of activated carbon per kg?",
        answer:
          "The price of activated carbon depends on the raw material, form, mesh or fineness, iodine or methylene blue value, quantity, packing and delivery terms, so we quote per enquiry rather than publish a list price. Send your specification and quantity through the quote form or WhatsApp for a quotation.",
      },
      {
        question: "Is activated carbon shipped as a dangerous good?",
        answer:
          "It depends on the grade. Regulated grades ship as UN 1362, Carbon, activated, Class 4.2 (self-heating), packing group III; grades that pass the UN self-heating test ship as non-dangerous goods. Section 14 of the safety data sheet for your grade states which applies, and the SDS is available on request with the quotation.",
      },
    ],
    seo: {
      title: "Activated Carbon Supplier & Exporter India | PAC, GAC",
      description:
        "Activated carbon (PAC, GAC, pellets) for water treatment, decolourisation and gas purification, quoted to your iodine value and mesh. Exporter, India.",
    },
  },
]

/** Every product page that is built, drafts included. Only the product route and its share card read this. */
export const allProducts: Product[] = catalogue

/**
 * Published products: every listing, count, search, the sitemap, llms.txt and
 * the quote form's suggestions. Drafts never appear here.
 */
export const productsDatabase: Product[] = catalogue.filter((p) => !p.draft)

/* ------------------------------------------------------------------------ */
/* Derived helpers                                                           */
/* ------------------------------------------------------------------------ */

export const categoriesBySlug = new Map(productCategories.map((c) => [c.slug, c]))

export function getCategory(slug: string): ProductCategory | undefined {
  return categoriesBySlug.get(slug as CategorySlug)
}

export function getProductsByCategory(slug: string): Product[] {
  return productsDatabase.filter((p) => p.category === slug)
}

/** Resolves a product page, drafts included (they build, but stay unlisted and noindex). */
export function getProduct(categorySlug: string, productSlug: string): Product | undefined {
  return allProducts.find((p) => p.category === categorySlug && p.slug === productSlug)
}

export function getProductBySlug(slug: string): Product | undefined {
  return productsDatabase.find((p) => p.slug === slug)
}

export function productHref(product: Product): string {
  return `/products/${product.category}/${product.slug}`
}

export function categoryHref(slug: CategorySlug | string): string {
  return `/products/${slug}`
}

export function categoryName(slug: string): string {
  return getCategory(slug)?.name ?? slug
}

/** The product whose image stands for the category on tiles and cards. */
export function categoryCover(slug: string): Product | undefined {
  const cover = getCategory(slug)?.cover
  return (cover && getProductBySlug(cover)) || productsDatabase.find((p) => p.category === slug)
}

export function countByCategory(slug: string): number {
  return getProductsByCategory(slug).length
}

/** Related products: same category (and sub-group where present) first. */
export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameGroup = productsDatabase.filter(
    (p) => p.slug !== product.slug && p.category === product.category && p.group === product.group,
  )
  const sameCategory = productsDatabase.filter(
    (p) => p.slug !== product.slug && p.category === product.category && !sameGroup.includes(p),
  )
  return [...sameGroup, ...sameCategory].slice(0, limit)
}

/** Maps a product to the visual treatment used by <ProductVisual />. */
export function visualFormFor(product: Product): VisualForm {
  if (product.visual) return product.visual
  if (product.category === "essential-oils") return "oil"
  if (product.category === "metals") return "metal"
  if (product.category === "ayurvedic-products") return product.group === "Powders" ? "powder" : "botanical"
  if (product.category === "pharma-intermediates") return "crystal"
  if (product.category === "phase-transfer-catalysts") return "crystal"

  const form = (product.physicalForm ?? "").toLowerCase()
  if (form.includes("crystal")) return "crystal"
  if (form.includes("powder")) return "powder"
  if (form.includes("liquid")) return "liquid"
  return "solid"
}

/* ------------------------------ Search ---------------------------------- */


function haystack(product: Product): string {
  return [
    product.name,
    product.slug.replace(/-/g, " "),
    categoryName(product.category),
    product.group ?? "",
    product.summary,
    product.overview ?? "",
    product.casNumber ?? "",
    product.molecularFormula ?? "",
    product.physicalForm ?? "",
    product.typicalGrade ?? "",
    ...(product.synonyms ?? []),
    ...product.applications,
    ...product.keywords,
  ]
    .join(" ")
    .toLowerCase()
}

export function searchProducts(query: string, category?: string): Product[] {
  const pool = category ? getProductsByCategory(category) : productsDatabase
  if (!query.trim()) return pool
  const terms = searchTerms(query)

  return pool
    .map((product) => ({ product, score: matchScore(product.name.toLowerCase(), haystack(product), terms) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.product.name.localeCompare(b.product.name))
    .map((r) => r.product)
}

/**
 * Compact search text for the in-page filters: identifiers, synonyms,
 * applications and keywords, without the long overview prose, so it can sit in
 * the page markup cheaply.
 */
export function productSearchText(product: Product): string {
  return [
    product.name,
    categoryName(product.category),
    product.group ?? "",
    product.summary,
    product.casNumber ?? "",
    product.molecularFormula ?? "",
    product.physicalForm ?? "",
    ...(product.synonyms ?? []),
    ...product.applications,
    ...product.keywords,
  ]
    .join(" ")
    .toLowerCase()
}

/* ------------------------------ SEO copy -------------------------------- */

/**
 * Kept short enough that the brand suffix added by the layout template still
 * fits inside a search result. The CAS number is only worth the characters
 * when the product name itself is short.
 */
/** Longest title shown in full on most search results. */
const TITLE_LIMIT = 60
const BRAND_SUFFIX = " | Sheetal Aromatics"

/**
 * Complete <title> for a product page (rendered as an absolute title). Adds the
 * brand only when it fits within TITLE_LIMIT, so long chemical names are never
 * cut off mid-word in search results.
 */
export function productSeoTitle(product: Product): string {
  if (product.seo?.title) {
    const branded = `${product.seo.title}${BRAND_SUFFIX}`
    return branded.length <= TITLE_LIMIT ? branded : product.seo.title
  }

  // Buyers search by CAS number and abbreviation (README §12), and export is the
  // first market, so those win the characters before the brand suffix does.
  const { name, casNumber: cas } = product
  const abbr = product.synonyms?.find((s) => /^[A-Z][A-Z0-9-]{1,7}$/.test(s) && !name.includes(s))
  const names = abbr ? [`${name} (${abbr})`, name] : [name]

  const candidates = [
    ...(cas
      ? names.flatMap((n) => [
          `${n} CAS ${cas} Supplier & Exporter${BRAND_SUFFIX}`,
          `${n} CAS ${cas} Supplier & Exporter, India`,
          `${n} CAS ${cas} Supplier, India`,
          `${n} CAS ${cas} Supplier`,
        ])
      : []),
    ...names.flatMap((n) => [
      `${n} Supplier & Exporter, India${BRAND_SUFFIX}`,
      `${n} Supplier & Exporter, India`,
      `${n} Exporter from India`,
      `${n} Supplier, India`,
    ]),
    cas ? `${name} | CAS ${cas}` : `${name} Supplier`,
  ]
  return candidates.find((t) => t.length <= TITLE_LIMIT) ?? candidates[candidates.length - 1]
}

/** Kept at or under 158 characters so search results are not truncated. */
export function productSeoDescription(product: Product): string {
  if (product.seo?.description) return product.seo.description

  // Lead with product facts (identity, grade, form, uses); the brand line is short and varies.
  const identity = product.casNumber ? ` (CAS ${product.casNumber})` : ""
  const grade = product.typicalGrade
  const form = product.physicalForm?.toLowerCase()
  const facts = !grade
    ? ""
    : /^\d/.test(grade) && !/oil|solution/i.test(grade)
      ? `${grade} ${form ?? "grade"}`
      : grade.charAt(0).toLowerCase() + grade.slice(1)
  const lead = facts ? `${product.name}${identity}, ${facts},` : `${product.name}${identity}`
  const tails = [
    "Quotes from Sheetal Aromatics, Ahmedabad.",
    "Bulk supply from Ahmedabad, India.",
    "Request a quote.",
  ]
  // Pick the tail by name so neighbouring products don't all end the same way.
  const start = [...product.slug].reduce((n, ch) => n + ch.charCodeAt(0), 0) % 2
  const ordered = [tails[start], tails[1 - start], tails[2]]

  // Short results get one more true line, so snippets use the space search results give them (120–158).
  const extras = ["COA and SDS on request.", "Supplied in India and for export."]
  let fallback: string | undefined
  for (const tail of ordered) {
    for (const count of [3, 2, 1]) {
      const uses = product.applications.slice(0, count).join(", ").toLowerCase()
      const candidate = `${lead} for ${uses}. ${tail}`
      if (candidate.length > 158) continue
      if (candidate.length >= 120) return candidate
      const longer = extras.map((extra) => `${candidate} ${extra}`).find((c) => c.length <= 158)
      if (longer && longer.length >= 120) return longer
      fallback ??= longer ?? candidate
    }
  }
  if (fallback) return fallback
  return `${product.name}${identity} for ${product.applications[0]?.toLowerCase() ?? "industrial use"}. Request a quote.`.slice(0, 158)
}
