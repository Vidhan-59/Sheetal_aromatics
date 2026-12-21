import type { Guide } from "@/lib/content/guides"

const guide: Guide = {
  slug: "tbahs-hplc-ion-pair-reagent",
  /** H1. Contains the primary keyword. */
  title: "TBAHS for HPLC: tetrabutylammonium hydrogen sulphate as an ion-pair reagent",
  /** Title tag, max 60 characters, primary keyword near the start. */
  seoTitle: "TBAHS for HPLC: Ion-Pair Reagent Guide for QC Labs",
  /** The main query answered directly in 40–60 words. */
  quickAnswer: {
    question: "What is TBAHS used for in HPLC?",
    answer:
      "In HPLC, TBAHS (tetrabutylammonium hydrogen sulphate, CAS 32503-27-8) is added to the mobile phase as an ion-pair reagent. The tetrabutylammonium cation pairs with acidic or anionic analytes, such as carboxylates, sulphonates and phosphates, so they are retained on a reversed-phase C18 column. The hydrogen sulphate counter-ion adds no halide to the mobile phase.",
  },
  /** Meta description, 140–155 characters. */
  description:
    "TBAHS for HPLC: how tetrabutylammonium ion pairing retains acidic analytes, TBAHS vs TBAB and TBA phosphate, and what an HPLC-grade COA should state.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  author: "vidhan-shah",
  readingMinutes: 8,
  audience:
    "QC and analytical-method chemists, pharmaceutical QC laboratories, procurement teams that buy lab reagents, and distributors of chromatography reagents, in India and overseas.",
  sections: [
    {
      heading: "Key takeaways",
      paragraphs: [],
      list: [
        "TBAHS is a cationic ion-pair reagent. In reversed-phase HPLC, the tetrabutylammonium ion increases the retention of acidic and anionic analytes that would otherwise elute near the void volume.",
        "The hydrogen sulphate counter-ion matters: it adds no bromide or other halide to the mobile phase, and it makes TBAHS solutions acidic, so the method must set the final pH.",
        "TBAB, TBA dihydrogen phosphate and TBA hydroxide supply the same cation. The choice between them depends on detection wavelength, the buffer system and how the method was validated.",
        "An HPLC buyer should specify assay, UV absorbance at the method wavelength, halide traces, water content and residue, and ask for a lot-specific COA. The values come from your method, not from a generic grade.",
      ],
    },
    {
      heading: "What is TBAHS, and why is TBAHS used in HPLC?",
      paragraphs: [
        "TBAHS is tetrabutylammonium hydrogen sulphate, a quaternary ammonium salt with CAS 32503-27-8 and formula C16H37NO4S (PubChem CID 94433). TBAHS is used in HPLC because its bulky, positively charged tetrabutylammonium cation pairs with negatively charged analytes. That pairing lets a reversed-phase column retain compounds that are too polar or too ionised to be retained on their own.",
        "The same substance appears under several names in methods, catalogues and customs papers. Search and specify by the CAS number, and treat these names as one product: tetrabutylammonium hydrogen sulphate, tetrabutyl ammonium hydrogen sulphate, tetrabutylammonium hydrogen sulfate, tetrabutylammonium bisulfate, tetra-n-butylammonium hydrogen sulfate, TBAHS and TBAHSO4. British texts write \"sulphate\"; US and pharmacopoeial texts usually write \"sulfate\".",
        "TBAHS is also a phase transfer catalyst in synthesis. That use is covered in our phase transfer catalyst selection guide. This guide deals only with TBAHS as an HPLC reagent, where the buying questions are different.",
      ],
    },
    {
      heading: "How does ion-pair chromatography with tetrabutylammonium work?",
      paragraphs: [
        "Ion-pair chromatography with tetrabutylammonium works by giving an anionic analyte a hydrophobic partner. Acids such as carboxylic acids, sulphonic acids and phosphates are ionised at mobile-phase pH values above their pKa. In that charged form they barely interact with a C18 phase and elute early, often with poor peak shape.",
        "Two models explain the effect, and both are used in practice. In the first, the tetrabutylammonium ion and the analyte anion form a neutral ion pair in the mobile phase, and the pair partitions into the stationary phase. In the second, the butyl chains of the reagent adsorb onto the C18 surface. The exposed positive charges then act as a dynamic anion exchanger. John Dolan's LCGC troubleshooting column (2008) describes the reagent as soap-like, with a nonpolar tail that binds the stationary phase and a charged head that attracts oppositely charged sample ions.",
        "Retention is then tuned by the reagent concentration, the organic modifier content and the pH. Methods typically state TBAHS as a molar concentration in the aqueous part of the mobile phase. More reagent usually means more retention of the anions, up to the point where the column surface is saturated.",
        "If you are qualifying a new reagent source for an existing method, you can request a quote, COA or sample at sheetalaromatics.com/request-a-quote and compare the COA with your current supplier's.",
      ],
    },
    {
      heading: "What should a lab know before running TBAHS in an HPLC method?",
      paragraphs: [
        "A lab should plan for slow equilibration, a dedicated column and a non-volatile mobile phase before running TBAHS. These are general features of ion-pair reversed-phase HPLC, not faults of a particular reagent lot. They affect method transfer and reagent qualification, so they belong in the purchasing discussion too.",
      ],
      list: [
        "Equilibration: Dolan (LCGC, 2008) notes that ion-pair reagents can need 20–50 column volumes or more to equilibrate, against about 10 for an ordinary reversed-phase method. This is one reason ion-pair methods are usually isocratic.",
        "Dedicated column: the same source notes that ion-pair reagents cannot be fully washed off a column. Keep one column for the ion-pair method, so traces do not change selectivity in other methods.",
        "Detector compatibility: tetrabutylammonium hydrogen sulphate is a non-volatile salt. It suits UV detection, but most laboratories avoid non-volatile ion-pair salts with mass spectrometry.",
        "Baseline: any UV-absorbing impurity in the reagent sits in the mobile phase for the whole run. At low wavelengths that raises the baseline and can create ghost or negative peaks, which is why UV absorbance is a buying parameter.",
        "pH: TBAHS gives an acidic solution (the catalogue technical note gives about pH 1–2 in water). Follow the method's instruction for adjusting pH, usually with a base or a phosphate buffer, after dissolving the reagent.",
      ],
    },
    {
      heading: "TBAHS vs TBAB, TBA phosphate and TBA hydroxide: which ion-pair source?",
      paragraphs: [
        "All four salts deliver the same tetrabutylammonium cation, so they give similar ion-pairing behaviour. What differs is the counter-ion, and the counter-ion stays in the mobile phase for the whole run. The table below is general guidance for comparing sources; the validated method always decides.",
        "The hydrogen sulphate counter-ion is chosen mainly because it is not a halide. Bromide absorbs light in the far UV, so a bromide salt can raise the baseline in a method read at low wavelength. Hydrogen sulphate brings acidity instead: its second dissociation has a pKa of about 2, so TBAHS lowers the pH of the solution and the method must re-adjust it.",
        "TBAHS does not buffer the mobile phase at the pH values most ion-pair methods use. Buffering comes from the phosphate, acetate or other buffer the method names. Where a method lists both TBAHS and a phosphate buffer, both are needed.",
      ],
      table: {
        caption: "Tetrabutylammonium ion-pair sources compared (general guidance, not a specification)",
        columns: ["Reagent", "Counter-ion and form", "What it brings to the mobile phase", "Points to check"],
        rows: [
          [
            "TBAHS, tetrabutylammonium hydrogen sulphate (CAS 32503-27-8)",
            "Hydrogen sulphate; crystalline solid",
            "No halide; acidic on dissolving, so pH is adjusted afterwards",
            "UV absorbance of a test solution; halide traces; water content",
          ],
          [
            "TBAB, tetrabutylammonium bromide",
            "Bromide; crystalline solid",
            "Bromide ions, which absorb in the far UV",
            "Usually chosen only where a method already names it; check the baseline at low wavelengths",
          ],
          [
            "TBA dihydrogen phosphate",
            "Phosphate; usually sold as an aqueous solution",
            "Phosphate, compatible with phosphate-buffered methods",
            "Concentration of the solution; UV absorbance; matching buffer pH",
          ],
          [
            "TBA hydroxide",
            "Hydroxide; usually an aqueous or alcoholic solution",
            "A strong base; methods neutralise it with an acid, such as phosphoric acid, to form the ion-pair buffer in situ",
            "Exact concentration; carbonate pick-up from air; handling of a corrosive base",
          ],
        ],
      },
    },
    {
      heading: "Which grade parameters should an HPLC buyer specify for TBAHS?",
      paragraphs: [
        "An HPLC buyer should specify the parameters that affect retention, baseline and method validation, and take the limits from the method or the lab's reagent specification. A synthesis-grade COA may report only assay and appearance. That is not enough for an analytical reagent, even when the assay figure looks the same.",
        "Use this checklist when writing an enquiry or reviewing a COA. It names what to ask for; it does not set values.",
      ],
      list: [
        "Identity: CAS 32503-27-8 and an identity test, such as IR, on the COA.",
        "Assay and its method: for example acidimetric titration or another stated method. An assay figure without the method cannot be compared between suppliers.",
        "UV absorbance: absorbance of a stated test solution at the wavelengths your method uses, with the concentration and path length given.",
        "Halide content: bromide and chloride traces, important where you chose TBAHS to avoid halide.",
        "Water content: by Karl Fischer titration. TBAHS is hygroscopic, and absorbed water lowers the effective concentration of a weighed mobile phase.",
        "Residue on ignition or sulphated ash, and insoluble matter: inorganic residue and particles can block frits and raise column back-pressure.",
        "Appearance and clarity of solution: a clear, colourless solution at the method concentration.",
        "Melting range: a quick consistency check between lots. The catalogue record gives 169–173 °C.",
        "Lot traceability: lot number, date of analysis and retest or expiry date on every COA, so the reagent can be recorded in the method file.",
      ],
    },
    {
      heading: "Does a pharmacopoeia define TBAHS as a reagent?",
      paragraphs: [
        "Pharmacopoeial HPLC methods name their reagents, and each pharmacopoeia defines its reagents in a separate reagent chapter. In the United States Pharmacopeia, that chapter is \"Reagents, Indicators and Solutions\". In the European Pharmacopoeia, it is section 4.1.1 \"Reagents\". If your monograph calls for tetrabutylammonium hydrogen sulfate, check whether that chapter carries an entry for it, and which tests the entry requires.",
        "Use the current edition of the pharmacopoeia your method follows, and copy its tests into your purchase specification. This guide does not repeat compendial limits, because they change between editions. A supplier can then report results against those tests on the COA, rather than against a general catalogue grade.",
      ],
    },
    {
      heading: "How hazardous is TBAHS, and how should it be stored?",
      paragraphs: [
        "TBAHS is hazardous mainly as an acidic, irritant or corrosive solid. PubChem's summary of company notifications to the European Chemicals Agency (ECHA) C&L Inventory covers 231 reports (viewed December 2026). Of these, 90.9% notify harmful if swallowed (H302), 73.6% serious eye irritation (H319), 70.1% skin irritation (H315) and 51.5% respiratory irritation (H335). About a quarter notify the more severe H314 (skin burns and eye damage) or H318 (serious eye damage), and 24.7% H412 (harmful to aquatic life).",
        "These are self-classifications, and they differ between notifiers. The safety data sheet supplied with each lot governs the classification, first aid and transport information for that material. Wear gloves and eye protection when weighing, avoid dust, and treat prepared solutions as acidic.",
        "Store TBAHS in tightly closed containers in a cool, dry place, because TBAHS is hygroscopic. Reseal containers promptly after weighing. For a validated method, record the lot number of the reagent used in each mobile-phase batch.",
      ],
    },
    {
      heading: "Sourcing TBAHS from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics is a supplier and exporter of aromatic and specialty chemicals in Ahmedabad, India, operating since 2005 and exporting to 5+ countries. The catalogue lists Tetrabutyl Ammonium Hydrogen Sulphate (TBAHS, CAS 32503-27-8) as a white crystalline powder, typically 99%+. The catalogue also lists Tetrabutyl Ammonium Bromide (TBAB, CAS 1643-19-2) for methods or processes that name the bromide salt.",
        "Analytical and synthesis uses need different specifications, so each enquiry is quoted against your own specification. Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms, with the COA, SDS, certificate of origin and shipping documents. Custom packaging and private labelling are available for distributors, and sample terms are confirmed for each enquiry.",
        "To get a quotation without extra rounds of questions, send the following:",
      ],
      list: [
        "The use: HPLC ion-pair reagent, and the detection method and wavelength",
        "The tests you need on the COA, with limits: assay and method, UV absorbance, halide traces, water, residue",
        "Any pharmacopoeial reagent entry or in-house reagent specification the material must meet",
        "Quantity, pack size (for example small lab packs or larger packs for repacking) and whether the order is a trial lot or regular supply",
        "Destination port and preferred Incoterm",
        "Request a quote, COA or sample at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: ["tetrabutyl-ammonium-hydrogen-sulphate", "tetrabutyl-ammonium-bromide"],
  relatedIndustries: ["pharmaceutical", "chemical-synthesis"],
  relatedCategories: ["phase-transfer-catalysts"],
  relatedGuides: ["phase-transfer-catalysts-selection-guide", "tbab-uses"],
  sources: [
    {
      label: "PubChem, US National Library of Medicine: tetrabutylammonium hydrogen sulfate (CID 94433)",
      href: "https://pubchem.ncbi.nlm.nih.gov/compound/94433",
    },
    {
      label: "Dolan, LCGC, LC Troubleshooting (2008): Ion Pairing — Blessing or Curse?",
      href: "https://www.chromatographyonline.com/view/ion-pairing-blessing-or-curse",
    },
    {
      label: "European Chemicals Agency (ECHA): C&L Inventory",
      href: "https://echa.europa.eu/information-on-chemicals/cl-inventory-database",
    },
    {
      label: "European Directorate for the Quality of Medicines (EDQM): European Pharmacopoeia",
      href: "https://www.edqm.eu/en/european-pharmacopoeia",
    },
  ],
  faqs: [
    {
      question: "Is TBAHS the same as tetrabutylammonium bisulfate?",
      answer:
        "Yes. Tetrabutylammonium bisulfate, tetrabutylammonium hydrogen sulfate, tetrabutyl ammonium hydrogen sulphate, TBAHS and TBAHSO4 all name the same compound, CAS 32503-27-8. \"Bisulfate\" is an older name for hydrogen sulphate. Quote the CAS number in every enquiry to avoid confusion with other tetrabutylammonium salts.",
    },
    {
      question: "Can TBAB replace TBAHS in an HPLC method?",
      answer:
        "Not without revalidation. Both supply the tetrabutylammonium cation, but TBAB adds bromide, which absorbs in the far UV and changes the mobile-phase pH and ionic composition. Use the salt the validated method names. Treat any change of ion-pair source as a method change under your laboratory's change-control procedure.",
    },
    {
      question: "Is TBAHS suitable for LC-MS?",
      answer:
        "TBAHS is generally not used with mass spectrometry, because it is a non-volatile salt that can deposit in the ion source. Laboratories that need ion pairing with MS detection usually switch to volatile reagents and develop the method around them. TBAHS methods are normally run with UV detection.",
    },
    {
      question: "Why does a TBAHS mobile phase need pH adjustment?",
      answer:
        "TBAHS releases acid when it dissolves, because hydrogen sulphate is itself a weak acid with a pKa of about 2. The solution is therefore strongly acidic. Methods set the working pH afterwards, usually with a base or a phosphate buffer, and the buffer, not TBAHS, holds the pH during the run.",
    },
    {
      question: "What documents come with an export shipment of TBAHS?",
      answer:
        "An export shipment of TBAHS from Sheetal Aromatics comes with a certificate of analysis (COA), a safety data sheet (SDS), a certificate of origin and the shipping documents for the agreed Incoterm. For an HPLC reagent, ask before ordering for a COA that reports the tests your method needs.",
    },
  ],
}

export default guide
