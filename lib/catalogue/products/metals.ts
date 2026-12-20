import type { Product } from "@/lib/catalogue/types"

/** Metals. Rules for every field: lib/catalogue/types.ts. */
export const metals: Product[] = [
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
]
