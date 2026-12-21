import type { ProductCategory } from "@/lib/catalogue/types"

/** Category order here is the order on the site (menus, grids, sitemap). */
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
      "Bulk essential oils and natural aroma isolates for perfumers, flavour houses, oral-care, personal-care, pharmaceutical and household-product manufacturers, and for importers and distributors. The range covers steam-distilled oils, among them lemongrass, clove, cinnamon, eucalyptus, peppermint, patchouli, sandalwood, rosemary and tea tree, and the isolates derived from them: eugenol, methyl eugenol and anethole. Every oil is quoted against the constituent profile you work to: name the botanical species, the plant part, crude or rectified, and the key constituent ranges by GC, such as citral, eugenol, 1,8-cineole, menthol or patchouli alcohol.",
    buyerNotes: [
      {
        heading: "How to specify an essential oil",
        paragraphs: [
          "An essential oil is a natural mixture, so its specification has to describe its identity and its composition. Start with the botanical species and the plant part, because they change the oil: clove bud, leaf and stem oils differ in eugenol content, cinnamon bark oil is led by cinnamaldehyde while cinnamon leaf oil is led by eugenol, and East Indian and Australian sandalwood oils have different santalol profiles.",
          "Then set ranges for the constituents you test, measured by gas chromatography (GC), and for the physical constants buyers usually check: relative density, refractive index, optical rotation and solubility in ethanol. Many oils have an ISO standard that defines these for a named type; quoting the standard, or your own specification, avoids misunderstandings. State whether you need crude or rectified oil, and natural oil or an isolate.",
        ],
      },
      {
        heading: "Documents, dangerous goods and export",
        paragraphs: [
          "A certificate of analysis for the lot, a safety data sheet and a certificate of origin are supplied with the shipping documents. Fragrance and cosmetic buyers often also need an IFRA conformity statement or an allergen declaration for their market: state what you need with the enquiry so it can be confirmed before you order.",
          "Many essential oils are flammable or harmful to aquatic life and are classed as dangerous goods for transport, so the classification of each oil is checked and shown on its safety data sheet before packing and booking. Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms. Custom packaging and private labelling are available, and sample terms are confirmed for each enquiry.",
        ],
      },
      {
        heading: "Essential oil or isolate: which to buy",
        paragraphs: [
          "Buy the essential oil when you want its full natural profile, for example clove oil for a natural flavour or fragrance accord. Buy the isolate when you need one compound at a defined assay, for example eugenol at 99%+ for oral-care formulations or as a starting material for other aroma chemicals. Isolates are identified by CAS number; oils are identified by species, plant part and constituent ranges.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you supply essential oils in bulk for export?",
        answer:
          "Yes. Sheetal Aromatics supplies essential oils and aroma isolates in bulk from Ahmedabad, India, to Indian buyers and to importers overseas. Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms, with a certificate of analysis, safety data sheet, certificate of origin and shipping documents.",
      },
      {
        question: "What should I include in an essential oil enquiry?",
        answer:
          "Include the oil and its botanical species, the plant part, crude or rectified, the constituent ranges you test by GC (for example citral in lemongrass oil or eugenol in clove oil), any ISO standard you work to, the quantity, the packing and the destination. Mention the end use, because flavour, fragrance and pharmaceutical buyers check different documents.",
      },
      {
        question: "Can I see a certificate of analysis before ordering?",
        answer:
          "Yes. A certificate of analysis for the specific lot offered is shared on request, so you can check it against your specification before you order. Tell us which constituents and physical constants you test, and confirm whether you also need a GC chromatogram, an IFRA statement or an allergen declaration.",
      },
      {
        question: "Are essential oils shipped as dangerous goods?",
        answer:
          "Often, yes. Many essential oils are flammable or harmful to aquatic life and are classed as dangerous goods for sea and air transport. The classification of each oil is checked and shown on its safety data sheet, and packing, labelling and the shipping booking follow it.",
      },
      {
        question: "Do you offer private labelling for essential oils?",
        answer:
          "Yes. Custom packaging and private labelling are available for buyers who sell essential oils under their own brand. Share the pack size, label artwork and market with the enquiry, and packing is confirmed per order.",
      },
    ],
    seo: {
      title: "Essential Oils Bulk Supplier & Exporter, India",
      description:
        "Bulk lemongrass, clove, cinnamon, eucalyptus, peppermint, patchouli and other essential oils plus eugenol and anethole, quoted to your GC spec. India.",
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
      "Bulk Ayurvedic herbs, botanical raw materials and herbal powders for supplement makers, Ayurvedic and herbal formulators, extraction units, food and personal-care manufacturers and importers. The range covers dried roots, fruits, seeds, rhizomes and leaves, such as Ashwagandha root, Amla, Harad, Baheda, Shatavari and dry ginger, and the powders milled from them, including Triphala, Moringa, Turmeric, Neem, Tulsi and Shilajit. Every item is quoted against your specification: name the botanical species, the plant part, whole, cut or powder, the mesh size and your limits for moisture, ash, marker content, heavy metals, microbes and pesticides.",
    groups: ["Herbs & Raw Materials", "Powders"],
    buyerNotes: [
      {
        heading: "How to specify an Ayurvedic raw material",
        paragraphs: [
          "A botanical has no CAS number, so the purchase specification has to carry its identity. Start with the accepted botanical name and the plant part, because the same common name can cover more than one species or part: Ashwagandha is traded as root and as leaf, and Harad is sold both as small immature fruits and as large mature ones.",
          "Then add the form (whole, cut or powder) and, for powders, the mesh size. Most buyers also set limits for moisture, foreign matter, total ash and acid-insoluble ash. Supplement and extraction buyers usually add a marker compound (withanolides for Ashwagandha, curcuminoids for Turmeric, fulvic acid for Shilajit) and limits for heavy metals, microbial counts and pesticide residues, often taken from the pharmacopoeia or food law of the market where the finished product is sold.",
        ],
      },
      {
        heading: "Documents, packing and export",
        paragraphs: [
          "Specification and test reports for a specific lot are shared on request, together with a certificate of origin and the usual shipping documents for export. If your market needs any other import document, for example a phytosanitary certificate, state it with the enquiry so it can be confirmed before you order.",
          "Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms. Packing is agreed per order, and custom packaging and private labelling are available for buyers who sell under their own brand. Sample terms are confirmed for each enquiry.",
        ],
      },
      {
        heading: "Herbs or powders: which to buy",
        paragraphs: [
          "Whole or cut herbs suit buyers who mill, extract or blend in-house and want to inspect the material by eye. Powders suit buyers who fill capsules, blend or package directly. A whole herb usually keeps its aroma and volatile content longer than the same herb once milled, so buyers who store stock for months often buy whole and mill closer to use.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you supply Ayurvedic herbs and herbal powders in bulk for export?",
        answer:
          "Yes. Sheetal Aromatics supplies Ayurvedic herbs, botanical raw materials and herbal powders in bulk from Ahmedabad, India, to Indian buyers and to importers overseas. Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms, with a certificate of origin and shipping documents.",
      },
      {
        question: "What should I include in an enquiry for an Ayurvedic raw material?",
        answer:
          "Include the botanical name, the plant part, whole, cut or powder, the mesh size for powders, the quantity, the destination and your limits for moisture, ash, marker content, heavy metals, microbial counts and pesticide residues. Name the market where the finished product will be sold, because its rules usually set those limits.",
      },
      {
        question: "Can I get test reports before ordering?",
        answer:
          "Specification and test reports for a specific lot are shared on request. Tell us which tests your market or customer requires, such as marker content, heavy metals, microbial counts or pesticide residues, and we will confirm what can be provided for that lot before you place the order.",
      },
      {
        question: "Do you offer private labelling for herbal powders?",
        answer:
          "Yes. Custom packaging and private labelling are available for buyers who sell herbal powders under their own brand. Share the pack size, label artwork and market with the enquiry, and the packing is confirmed per order.",
      },
      {
        question: "Can you source a herb that is not listed here?",
        answer:
          "Often, yes. The catalogue shows the botanical raw materials buyers ask for most, and more than 500 products are sourced on request. Send the botanical name, plant part, form and specification, and we will confirm whether it can be supplied.",
      },
    ],
    seo: {
      title: "Ayurvedic Herbs & Herbal Powders Bulk Exporter, India",
      description:
        "Bulk Ashwagandha, Amla, Triphala, Moringa, Turmeric, Shilajit and 25+ Ayurvedic herbs and powders, quoted to your specification. Exporter, Ahmedabad, India.",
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
