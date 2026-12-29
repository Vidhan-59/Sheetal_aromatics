import type { Guide } from "@/lib/content/guides"

const guide: Guide = {
  slug: "phase-transfer-catalysts-selection-guide",
  title: "Phase transfer catalysts: choosing between TEBAC, TBAB and phosphonium salts",
  seoTitle: "Choosing a Phase Transfer Catalyst: TEBAC vs TBAB",
  quickAnswer: {
    question: "TEBAC or TBAB: which phase transfer catalyst should you use?",
    answer:
      "TEBAC (benzyl triethyl ammonium chloride, 13 carbons) is relatively hydrophilic and suits reactions with concentrated aqueous sodium hydroxide, such as dichlorocarbene chemistry. TBAB (tetrabutyl ammonium bromide, 16 carbons) is more lipophilic and is the general-purpose choice for alkylation and nucleophilic substitution. For a new reaction, trial both.",
  },
  description:
    "How quaternary ammonium and phosphonium phase transfer catalysts work, and how lipophilicity, counter-ion and stability guide the choice for a reaction.",
  datePublished: "2026-10-21",
  dateModified: "2026-12-06",
  readingMinutes: 7,
  audience:
    "Process chemists, R&D teams and buyers selecting or sourcing quaternary ammonium and phosphonium salts for synthesis.",
  sections: [
    {
      heading: "What a phase transfer catalyst does",
      paragraphs: [
        "Many useful reactions combine an organic substrate, dissolved in an organic solvent, with an inorganic reagent — hydroxide, cyanide, a halide or a carboxylate — that only dissolves in water or exists as a solid. Without help, the two barely meet. A phase transfer catalyst (PTC) is a salt with a bulky, organic-soluble cation, typically a quaternary ammonium or phosphonium ion. It pairs with the reactive anion and carries it into the organic phase, where the reaction proceeds, then returns to collect more.",
        "The result is faster reactions under milder conditions, often with cheap inorganic bases in place of expensive anhydrous reagents and solvents. PTC chemistry is used widely for alkylation of active methylene compounds, O- and N-alkylation, nucleophilic substitution, dichlorocarbene reactions and oxidations.",
      ],
    },
    {
      heading: "Lipophilicity: the first selection criterion",
      paragraphs: [
        "The cation must be organic-soluble enough to carry the anion into the organic phase, but not so lipophilic that it stays there. A useful rule of thumb is the total number of carbon atoms on the cation:",
      ],
      list: [
        "Benzyl triethyl ammonium chloride (TEBAC, 13 carbons) — relatively hydrophilic; the classic catalyst for reactions with concentrated aqueous sodium hydroxide, including dichlorocarbene chemistry.",
        "Tetrabutyl ammonium bromide (TBAB, 16 carbons) — a balanced, general-purpose choice and one of the most widely used PTCs.",
        "Benzyl tributyl ammonium chloride (19 carbons) — more lipophilic, useful when the anion is hard to extract or the organic phase is non-polar.",
      ],
    },
    {
      heading: "The counter-ion matters",
      paragraphs: [
        "The catalyst's own anion competes with the anion you want to transfer. Chloride and bromide salts are the usual starting point. Hydrogen sulphate salts such as tetrabutyl ammonium hydrogen sulphate (TBAHS) are chosen when a halide would interfere, and are also used in ion-pair extraction. Iodide salts such as tetrabutyl ammonium iodide can act as a co-catalyst, converting a sluggish alkyl chloride into a more reactive iodide in situ.",
        "Some quaternary salts are bought for the anion itself rather than as catalysts: tetrabutyl ammonium fluoride (TBAF) is a soluble fluoride source, best known for removing silyl protecting groups, and tetraethyl ammonium tetrafluoroborate (TEABF4) is used as an electrolyte.",
      ],
    },
    {
      heading: "Ammonium or phosphonium?",
      paragraphs: [
        "Quaternary phosphonium salts are generally more thermally stable than their ammonium counterparts, which can degrade at high temperature in strongly basic media. Phosphonium salts, however, are less tolerant of strong base. In practice, ammonium salts are the default for most base-mediated PTC work, while phosphonium salts are chosen for higher-temperature reactions under neutral or mildly basic conditions.",
        "Triphenyl phosphonium salts also have a second, separate role: benzyl, butyl, ethyl and methyl triphenyl phosphonium halides are the precursors to the ylides used in Wittig olefination, and some, such as benzyl triphenyl phosphonium chloride, are used as curing accelerators for fluoroelastomers.",
      ],
    },
    {
      heading: "Common catalysts compared",
      paragraphs: [
        "The table summarises where each common salt is usually considered. It is a starting point for screening, not a prediction: the best catalyst for a given reaction is normally confirmed by trial.",
      ],
      table: {
        caption: "Quaternary ammonium and phosphonium salts used in phase transfer catalysis",
        columns: ["Catalyst", "Type", "Typical uses", "Notes"],
        rows: [
          [
            "TEBAC / BTEAC — benzyl triethyl ammonium chloride (CAS 56-37-1)",
            "Quaternary ammonium chloride",
            "Reactions with concentrated aqueous sodium hydroxide: dichlorocarbene additions and C-alkylation of active methylene compounds such as phenylacetonitrile",
            "13 carbons, relatively hydrophilic; hygroscopic solid",
          ],
          [
            "Benzyl tributyl ammonium chloride (CAS 23616-79-7)",
            "Quaternary ammonium chloride",
            "Alkylation and substitution where the anion is hard to extract or the solvent is non-polar",
            "19 carbons, more lipophilic than TEBAC",
          ],
          [
            "TBAB — tetrabutyl ammonium bromide (CAS 1643-19-2)",
            "Quaternary ammonium bromide",
            "General-purpose PTC: O-, N- and C-alkylation, nucleophilic substitution, esterification and oxidations",
            "16 carbons, balanced lipophilicity; can degrade to tributylamine in hot, concentrated alkali",
          ],
          [
            "TBAHS — tetrabutyl ammonium hydrogen sulphate (CAS 32503-27-8)",
            "Quaternary ammonium hydrogen sulphate",
            "Reactions where a halide would interfere; ion-pair extraction; ion-pair reagent in HPLC",
            "Consumes one equivalent of base; the sulphate formed stays in the water phase and barely competes with the reacting anion",
          ],
          [
            "TBAI — tetrabutyl ammonium iodide (CAS 311-28-4)",
            "Quaternary ammonium iodide",
            "Co-catalyst for alkylations with alkyl chlorides, which it converts to more reactive iodides in situ",
            "Iodide is lipophilic and can slow the transfer of other anions; may discolour on exposure to light and air",
          ],
          [
            "Tetraalkyl phosphonium salts, such as tetrabutyl phosphonium bromide",
            "Quaternary phosphonium halide",
            "Higher-temperature substitution reactions under neutral or mildly basic conditions",
            "More thermally stable than ammonium analogues, but decompose in strong base",
          ],
          [
            "Triphenyl phosphonium salts — benzyl, butyl, ethyl and methyl triphenyl phosphonium halides",
            "Quaternary phosphonium halide",
            "Wittig ylide precursors; benzyl triphenyl phosphonium chloride as a fluoroelastomer curing accelerator; ethyl triphenyl phosphonium salts in epoxy resin curing",
            "Usually bought as reagents rather than as phase transfer catalysts",
          ],
        ],
      },
    },
    {
      heading: "Liquid–liquid or solid–liquid?",
      paragraphs: [
        "In liquid–liquid PTC the inorganic reagent is dissolved in water, often as a concentrated solution such as 50% sodium hydroxide, and the catalyst shuttles anions across the interface. In solid–liquid PTC the reagent is a finely ground solid — potassium carbonate, potassium hydroxide or a salt such as potassium acetate — suspended in the organic solvent, and the catalyst draws anions from the solid surface.",
        "Solid–liquid conditions keep water out of the organic phase, which helps when the substrate or product hydrolyses easily, and the transferred anion carries less water with it, which can make it more reactive. Liquid–liquid systems are simpler to handle and separate at scale. Crown ethers and polyethylene glycols can also act as phase transfer agents, particularly in solid–liquid systems, but quaternary salts remain the usual industrial choice.",
      ],
    },
    {
      heading: "Practical points for scale-up",
      paragraphs: [
        "Several factors that are minor in the laboratory matter in the plant:",
      ],
      list: [
        "Agitation — many PTC reactions are limited by transfer across the interface, so stirring speed and reactor geometry can change the reaction rate. Keep agitation consistent when scaling up.",
        "Catalyst degradation — in hot, concentrated alkali, quaternary ammonium salts can undergo Hofmann elimination; tetrabutyl ammonium salts give tributylamine and butene. The amine can appear in the product as an impurity or an odour.",
        "Catalyst poisoning — highly lipophilic anions such as iodide or tosylate tend to stay paired with the catalyst and slow the transfer of the anion you need. This is why chloride or bromide is usually preferred unless iodide is wanted as a co-catalyst.",
        "Removal from the product — most quaternary salts partition into water and are removed by aqueous washes; more lipophilic catalysts may need extra washes. In pharmaceutical synthesis, residual catalyst and its breakdown products are controlled like any other process impurity.",
      ],
    },
    {
      heading: "What to specify when you buy",
      paragraphs: [
        "Quaternary salts are often hygroscopic, and water or halide content can affect sensitive reactions. When requesting a quotation, state:",
      ],
      list: [
        "Assay, and the method used to measure it",
        "Moisture limit (and whether an anhydrous grade or an aqueous solution is wanted)",
        "Halide or other anion limits, for non-halide salts",
        "Pack size and storage requirements",
      ],
    },
    {
      heading: "Sourcing phase transfer catalysts from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics supplies the catalysts compared in this guide as crystalline powders, including Benzyl Triethyl Ammonium Chloride (TEBAC, CAS 56-37-1), Tetrabutyl Ammonium Bromide (TBAB, CAS 1643-19-2, typically 99%+), Tetrabutyl Ammonium Hydrogen Sulphate (TBAHS, CAS 32503-27-8, typically 99%+) and Tetrabutyl Ammonium Iodide (TBAI, CAS 311-28-4, typically 99%+). The phosphonium salts Ethyl Triphenyl Phosphonium Bromide (CAS 1530-32-1), Methyl Triphenyl Phosphonium Bromide (CAS 1779-49-3) and Benzyl Triphenyl Phosphonium Chloride (CAS 1100-88-5) are also in the catalogue.",
        "Each enquiry is quoted against your own specification. State the assay, the water content limit, the pack size and whether the catalyst is for a trial batch or regular production. Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms, with the COA, SDS, certificate of origin and shipping documents. Sample terms are confirmed for each enquiry.",
        "To request a quotation, COA or sample, use the quotation form at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: [
    "benzyl-triethyl-ammonium-chloride",
    "tetrabutyl-ammonium-bromide",
    "benzyl-tributyl-ammonium-chloride",
    "tetrabutyl-ammonium-hydrogen-sulphate",
    "benzyl-triphenyl-phosphonium-chloride",
    "tetrabutyl-ammonium-iodide",
    "ethyl-triphenyl-phosphonium-bromide",
    "methyl-triphenyl-phosphonium-bromide",
  ],
  relatedGuides: ["tebac-supplier-india", "tbab-uses"],
  relatedIndustries: ["chemical-synthesis", "pharmaceutical"],
  relatedCategories: ["phase-transfer-catalysts"],
  sources: [
    { label: "PubChem, US National Library of Medicine — compound records", href: "https://pubchem.ncbi.nlm.nih.gov" },
    { label: "IUPAC Compendium of Chemical Terminology (Gold Book)", href: "https://goldbook.iupac.org" },
    { label: "European Chemicals Agency (ECHA) — registered substance information", href: "https://echa.europa.eu" },
  ],
  faqs: [
    {
      question: "What is the difference between TEBAC and TBAB?",
      answer:
        "Both are quaternary ammonium phase transfer catalysts. TEBAC (benzyl triethyl ammonium chloride) has 13 carbon atoms and is relatively hydrophilic, which suits reactions with concentrated aqueous sodium hydroxide such as dichlorocarbene chemistry. TBAB (tetrabutyl ammonium bromide) has 16 carbons, is more lipophilic and is a general-purpose choice for alkylation and substitution. For a new reaction, trial both.",
    },
    {
      question: "Why use TBAHS instead of TBAB as a phase transfer catalyst?",
      answer:
        "Tetrabutyl ammonium hydrogen sulphate is chosen when bromide would interfere with the reaction or contaminate the product. Under basic conditions its hydrogen sulphate anion is neutralised to sulphate, which stays in the aqueous phase and hardly competes with the anion being transferred. It consumes one equivalent of base. TBAHS is also used as an ion-pair reagent in extraction and HPLC.",
    },
    {
      question: "Are phosphonium salts better phase transfer catalysts than ammonium salts?",
      answer:
        "Not in general. Quaternary phosphonium salts tolerate higher temperatures, so they suit hot reactions under neutral or mildly basic conditions. Quaternary ammonium salts are less thermally stable but cope better with strong base, and they are more widely used, so they remain the default for most base-mediated phase transfer reactions. The reaction conditions decide which family fits.",
    },
    {
      question: "Does water content matter when buying a phase transfer catalyst?",
      answer:
        "It can. Many quaternary ammonium and phosphonium salts are hygroscopic, and the water they absorb lowers the assay and can affect water-sensitive or solid–liquid reactions. State a moisture limit in your specification, say whether an anhydrous grade or an aqueous solution is wanted, and keep opened containers tightly closed in a dry place.",
    },
  ],
}

export default guide
