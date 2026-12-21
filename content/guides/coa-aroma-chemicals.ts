import type { Guide } from "@/lib/content/guides"

/**
 * DRAFT. Not on the site until published with: npm run blog:publish -- coa-aroma-chemicals
 * Rules: blog/site-profile.md and .claude/commands/blog-post.md. Check with: npm run blog:check -- blog/drafts/2026-12-21-coa-aroma-chemicals.ts
 */
const guide: Guide = {
  slug: "coa-aroma-chemicals",
  /** H1. Contains the primary keyword. */
  title: "How to read a COA for aroma chemicals: an annotated benzyl acetate example",
  /** Title tag, max 60 characters, primary keyword near the start. */
  seoTitle: "How to Read a COA for Aroma Chemicals, Line by Line",
  /** The main query answered directly in 40–60 words. */
  quickAnswer: {
    question: "How do you read a certificate of analysis (COA) for an aroma chemical?",
    answer:
      "Read a COA for aroma chemicals in three passes. First, check identity: product name, CAS number, lot number and dates match your order and the drums. Second, compare each result with your specification, using the same method and basis. Third, check authenticity: numerical results, a method for every test, and a dated, signed quality release.",
  },
  /** Meta description, 140–155 characters. */
  description:
    "How to read a COA for aroma chemicals: an annotated benzyl acetate certificate, GC area % vs assay, red flags, and how a COA differs from an SDS.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  author: "vidhan-shah",
  readingMinutes: 12,
  audience:
    "Quality-control, R&D and procurement staff at fragrance, flavour, cosmetics and personal-care companies who approve aroma chemical lots from a new or overseas supplier.",
  sections: [
    {
      heading: "Key takeaways",
      paragraphs: [],
      list: [
        "A certificate of analysis (COA) reports the test results for one lot. It proves conformity only to the specification and methods it names, so agree those before you order.",
        "Read every COA for aroma chemicals in three passes: identity (name, CAS, lot, dates), results against your specification, and authenticity (methods, numbers, signature).",
        "GC purity reported as \"area %\" is not the same as assay by weight. Ask which one the COA reports before you compare two suppliers.",
        "A \"typical analysis\", results identical across lots, a missing method or a missing retest date are reasons to ask questions before you release the lot.",
        "A COA is not an SDS, a specification or a certificate of origin. Each document answers a different question, and an import file usually needs all four.",
      ],
    },
    {
      heading: "What is a certificate of analysis for an aroma chemical, and what does it prove?",
      paragraphs: [
        "A certificate of analysis is the document that reports the test results for one specific lot of a material, against stated limits and methods. For aroma chemicals such as benzyl acetate, methyl salicylate or Yara Yara crystal, the COA normally covers identity, purity, physical constants and odour. It is the main evidence a quality team uses to release an incoming lot.",
        "A COA proves less than many buyers assume. It shows that the tested sample met the limits printed on it, by the methods printed on it. Your limits may be tighter, or your method different. Then a COA can say \"complies\" while the lot still fails your own test.",
        "This guide explains how to read a COA for aroma chemicals line by line, using an annotated benzyl acetate certificate. It also covers the red flags quality teams look for and how the COA fits with the other documents in an import file. The values in the example are placeholders, not results for any real lot.",
      ],
    },
    {
      heading: "What should every COA for aroma chemicals contain?",
      paragraphs: [
        "A complete COA identifies the material and the lot, lists each test with its limit, method and numerical result, and carries a dated, signed release. Aroma chemicals have no single global COA rule. The most widely cited benchmarks come from pharmaceutical quality guidance, and they work well as a checklist for any traded chemical.",
        "ICH Q7, the good manufacturing practice guide for active pharmaceutical ingredients, sets out COA content in section 11.4. It asks for the grade, batch number, release date and retest or expiry date. It also asks for each test with its acceptance limits and numerical results, and a date and signature from the quality unit. The WHO model certificate of analysis (WHO Technical Report Series No. 1010, Annex 4, 2018) adds a certificate number, page numbering and a reference to each test procedure.",
        "Both documents also deal with certificates re-issued by traders. ICH Q7 (11.44) says such a COA should name the laboratory that performed the analysis. It should also refer to the original manufacturer and the original batch certificate. The WHO model asks for the original manufacturer's name and address, plus the trader's. If your quality system follows either guideline, state that requirement in your enquiry.",
      ],
      list: [
        "Product name, grade and CAS number",
        "Lot or batch number, matching the labels on the drums",
        "Date of manufacture, date of release, and a retest or expiry date",
        "Each test, its acceptance limit, its method reference and the numerical result",
        "A conclusion that the lot conforms, or does not, to the stated specification",
        "Name and address of the issuing laboratory or company, a certificate number and page numbers",
        "Date and signature of an authorised person in quality control or quality assurance",
      ],
    },
    {
      heading: "How to read a COA for aroma chemicals line by line: an annotated benzyl acetate example",
      paragraphs: [
        "The table walks through a COA for Benzyl Acetate (CAS 140-11-4), the jasmine-type ester used in perfumery and flavours. Every value in the middle column is a placeholder. Replace it with the limit from your own specification, or with the result on the supplier's lot COA. The right-hand column says what each line tells you and what to check.",
        "Where a published reference exists, the table names it. JECFA, the FAO/WHO expert committee on food additives, publishes a specification for benzyl acetate as flavouring agent No. 23. PubChem reproduces two of its ranges: specific gravity 1.049–1.059 and refractive index 1.500–1.504. Confirm the measurement temperature in the JECFA monograph before you use either range as a limit.",
        "Want a supplier to fill in this table for your grade? Send it with your enquiry and ask for a recent lot COA against it. That one step usually settles most quality questions before the first order.",
      ],
      table: {
        caption: "Annotated COA for benzyl acetate: placeholder entries, what each line means and what to check",
        columns: ["COA line", "Example entry (placeholder)", "What it tells you", "What to check"],
        rows: [
          [
            "Product name, CAS, grade",
            "Benzyl Acetate, CAS 140-11-4, grade ___",
            "Which substance and which grade the certificate covers",
            "Name and CAS match your purchase order exactly; grade matches the one quoted",
          ],
          [
            "Lot or batch number",
            "Lot ___",
            "Ties the results to one production or blending lot",
            "Same number on the COA, the drum labels, the packing list and the invoice",
          ],
          [
            "Manufacture, release and retest dates",
            "Mfg ___ / Released ___ / Retest ___",
            "When the lot was made, when it was approved and when it should be re-examined",
            "A retest or expiry date is present; ICH Q7 defines a retest date as the date to re-examine a material for continued suitability",
          ],
          [
            "Appearance",
            "Clear, colourless liquid (limit e.g. per your spec)",
            "A quick visual check for haze, particles or colour",
            "The wording matches your specification, not a looser description",
          ],
          [
            "Odour",
            "Conforms to standard",
            "The lot was smelled against a retained reference sample",
            "Ask which reference was used; evaluate the odour yourself on a smelling strip against your own standard",
          ],
          [
            "Purity by GC",
            "___ % (area %), limit e.g. per your spec",
            "Share of the main peak in the gas chromatogram",
            "Whether the figure is area % or assay by weight (see the next section); ask for the chromatogram on a first lot",
          ],
          [
            "Specific gravity or relative density",
            "___ at ___ °C (JECFA range 1.049–1.059, per PubChem)",
            "Mass per volume compared with water; a simple identity and purity check",
            "The measurement temperature is stated; ISO 279 is the reference method for essential oils at 20 °C",
          ],
          [
            "Refractive index",
            "___ at ___ °C (JECFA range 1.500–1.504, per PubChem)",
            "How the liquid bends light; sensitive to contamination and mix-ups",
            "Temperature is stated; ISO 280 is the essential-oil method often named for this test",
          ],
          [
            "Acid value",
            "___ mg KOH/g (limit e.g. per your spec)",
            "Free acid in the sample; for an acetate ester, mainly acetic acid from hydrolysis",
            "Method named; a higher figure on retest than at release can point to moisture or ageing",
          ],
          [
            "Water (Karl Fischer)",
            "___ % w/w (limit e.g. per your spec)",
            "Moisture content, measured by Karl Fischer titration",
            "Included if your specification sets a limit; water can drive ester hydrolysis in storage",
          ],
          [
            "Colour (platinum-cobalt)",
            "___ Pt-Co / APHA (limit e.g. per your spec)",
            "How far the liquid is from water-white",
            "Method named, usually ASTM D1209; the scale suits light-coloured liquids only",
          ],
          [
            "Heavy metals or specific impurities",
            "Lead ___ mg/kg, method ___ (only where required)",
            "Contaminants that matter for food, flavour or regulated uses",
            "Present only if your market or grade needs it; check who tested it and by which method",
          ],
          [
            "Method references",
            "e.g. GC: in-house method ___; SG: ISO 279",
            "How each result was obtained",
            "Every test has a method; results by different methods are not directly comparable",
          ],
          [
            "Conclusion and release",
            "Complies with specification ___; signed ___, QC/QA, date ___",
            "The formal decision that the lot meets the stated specification",
            "Specification reference, name, role, signature and date are all present",
          ],
        ],
      },
    },
    {
      heading: "What does GC purity \"area %\" mean, and how is it different from assay by weight?",
      paragraphs: [
        "GC area % is the main peak's share of the total peak area in the gas chromatogram. Assay by weight is the measured mass fraction of the substance, found by calibrating against a weighed standard. The two figures are close for many simple esters, but they are not the same measurement.",
        "The FAO/WHO general GC method for flavouring agents warns that sizeable errors can occur when area percent is read directly as weight percent. Area normalisation assumes that every component gives the same detector response. It also assumes that the whole sample elutes and every peak is measured. Water, inorganic salts and non-volatile residues give no peak, so area % cannot see them.",
        "An internal-standard assay corrects for these limits. A weighed amount of a reference compound is added, and a response factor is calculated from weighed calibration mixtures. The FAO method describes this calibration and says it should be repeated periodically.",
        "For a buyer, the practical rule is simple. When two suppliers quote \"99%\", ask whether each figure is GC area % or assay by weight, and on which basis. If your specification sets a purity limit, state the method and basis in the specification itself.",
      ],
    },
    {
      heading: "Which COA lines change for methyl salicylate, menthol and Yara Yara crystal?",
      paragraphs: [
        "The COA pattern stays the same across aroma chemicals, but the physical tests follow the material's form. Liquids carry specific gravity and refractive index; crystals usually carry a melting range instead. The identity checks matter most where one trade name covers more than one substance.",
      ],
      list: [
        "Methyl Salicylate (CAS 119-36-8) is a liquid ester, so its COA follows the benzyl acetate pattern. Expect GC purity, specific gravity, refractive index, acid value, colour and odour. Check the CAS, because the wintergreen name is also used for natural oils.",
        "Menthol is a crystal with stereoisomers. PubChem links CAS 89-78-1 to several isomers of menthol. It lists the (−) isomer alone under CAS 2216-51-5. Check that the CAS and isomer on the COA match your order; an optical rotation line helps where the isomer matters.",
        "Yara Yara Crystal (CAS 93-04-9) is 2-methoxynaphthalene in crystal form. Its COA usually shows appearance, melting range and GC purity in place of liquid constants. Confirm the CAS, because the trade name \"nerolin\" is used for more than one naphthyl ether.",
      ],
    },
    {
      heading: "What are the red flags on an aroma chemical COA?",
      paragraphs: [
        "The common red flags are a COA that does not belong to your lot, results without numbers or methods, and results that never change. None of these proves the material is wrong. Each one is a reason to ask a question before you release the lot.",
        "ICH Q7 section 7.31 says that reliability of certificates of analysis should be checked at regular intervals. It also asks for a full in-house analysis at appropriate intervals to compare with the COA. The same habit works for aroma chemicals: test the first lots yourself, then test at intervals.",
      ],
      table: {
        caption: "Red flags on a COA for aroma chemicals and what to ask",
        columns: ["Red flag", "Why it matters", "What to ask for"],
        rows: [
          [
            "Headed \"typical analysis\" or \"specification\", with no lot number",
            "A typical COA describes the product in general, not the lot you received",
            "The lot COA for the lot number on your drums",
          ],
          [
            "Results identical across lots, to the last decimal",
            "Real lots vary slightly; identical figures suggest copied results",
            "The GC chromatogram or test records for the current lot",
          ],
          [
            "\"Complies\" or \"passes\" with no numbers",
            "ICH Q7 asks for numerical results where tests are numerical",
            "A COA that states the measured value for each numerical test",
          ],
          [
            "No method named for a test",
            "You cannot compare the result with your own test or limit",
            "The method reference or a short method summary",
          ],
          [
            "No retest or expiry date",
            "You cannot tell how long the lot stays within specification",
            "The retest date and the storage conditions it assumes",
          ],
          [
            "CAS number or name differs from your order",
            "It may be a different substance, isomer or grade",
            "A corrected COA, or confirmation of exactly what was shipped",
          ],
          [
            "Lot number differs from the drum labels or invoice",
            "The certificate may belong to another lot",
            "A COA that matches every label in the shipment",
          ],
          [
            "Purity given with no basis",
            "GC area % and assay by weight are different figures",
            "The method and basis behind the purity figure",
          ],
          [
            "No signature, date or issuing laboratory",
            "Nobody has taken responsibility for the release",
            "A dated, signed COA that names who tested the lot",
          ],
        ],
      },
    },
    {
      heading: "How does a COA differ from an SDS, a specification and a certificate of origin?",
      paragraphs: [
        "A specification says what the material must be, and the COA says whether this lot met it. The SDS says how to handle it safely, and the certificate of origin says where the goods come from. Importers often receive all four in one email. Each serves a different reader, so file and check them separately.",
        "The safety data sheet follows the 16-section format of the UN Globally Harmonized System (GHS). It covers hazards, handling, storage and transport, and it is issued per product, not per lot. A fragrance compound may also come with an IFRA certificate of conformity. That certificate is a statement about use levels against the IFRA Standards, not an analytical result.",
      ],
      table: {
        caption: "COA, specification, SDS and certificate of origin compared",
        columns: ["Document", "Question it answers", "Lot-specific?", "Who mainly uses it"],
        rows: [
          [
            "Specification",
            "What must the material meet, and by which methods?",
            "No; agreed before ordering",
            "Quality and R&D, when approving a supplier",
          ],
          [
            "Certificate of analysis (COA)",
            "Did this lot meet the specification?",
            "Yes; one COA per lot",
            "Quality control, when releasing the lot",
          ],
          [
            "Safety data sheet (SDS)",
            "What are the hazards, and how is the material handled, stored and shipped?",
            "No; per product, revised when information changes",
            "Safety, warehouse and logistics staff",
          ],
          [
            "Certificate of origin",
            "In which country were the goods produced?",
            "Per shipment",
            "Customs broker and importer, for clearance and any tariff preference",
          ],
        ],
      },
    },
    {
      heading: "What should you do when the COA and your own test disagree?",
      paragraphs: [
        "Check the method and the basis first, because most disagreements come from different methods, temperatures or calculation bases. Only then treat the gap as a quality problem. A short, documented process keeps the discussion factual.",
      ],
      list: [
        "Confirm that you tested the same lot number, from an unopened, correctly stored container.",
        "Compare methods: GC column and calculation (area % or weight), measurement temperature, and units.",
        "Send the supplier your result, method and chromatogram, and ask for theirs for the same lot.",
        "If the gap remains, test a retained sample in an independent laboratory accredited to ISO/IEC 17025.",
        "Record the outcome and add any missing method or basis to your specification for future orders.",
      ],
    },
    {
      heading: "Buying aroma chemicals from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics is a supplier and exporter of aromatic and specialty chemicals in Ahmedabad, India, trading since 2005 and exporting to 5+ countries. Its Aromatic Chemicals range includes Benzyl Acetate (CAS 140-11-4, 99%+, liquid) and Methyl Salicylate (CAS 119-36-8, 99%+, liquid). It also lists Menthol (CAS 89-78-1, 99%+, crystals) and Yara Yara Crystal (CAS 93-04-9, crystals). Each is quoted against the buyer's specification.",
        "Send your specification with the enquiry, or the annotated table above with your limits filled in. Ask for a recent lot COA with the quotation. Does your quality system need the testing laboratory, the original batch reference or a chromatogram? Say so in the first message, so it can be confirmed before you order.",
        "Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms. They travel with the COA, SDS, certificate of origin and shipping documents. Custom packaging, private labelling and custom manufacturing to a buyer's specification are available, and sample terms are confirmed for each enquiry.",
        "To request a quote, COA or sample, use the form at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: ["benzyl-acetate", "methyl-salicylate", "yara-yara-crystal", "menthol"],
  relatedGuides: ["chemical-quotation-checklist", "importing-chemicals-from-india"],
  relatedIndustries: ["fragrance-and-flavour", "cosmetics-and-personal-care"],
  relatedCategories: ["aromatic-chemicals"],
  sources: [
    {
      label: "ICH Q7 — Good Manufacturing Practice Guide for Active Pharmaceutical Ingredients (sections 7.31, 11.4, 17.6 and glossary)",
      href: "https://database.ich.org/sites/default/files/Q7%20Guideline.pdf",
    },
    {
      label: "WHO Technical Report Series No. 1010, Annex 4 (2018) — WHO model certificate of analysis",
      href: "https://www.who.int/publications/m/item/trs1010-annex4",
    },
    {
      label: "FAO/WHO JECFA — general gas chromatographic assay method for flavouring agents",
      href: "https://www.fao.org/4/X3860E/X3860E44.htm",
    },
    {
      label: "WHO JECFA database — Benzyl acetate (JECFA No. 23, CAS 140-11-4)",
      href: "https://apps.who.int/food-additives-contaminants-jecfa-database/Home/Chemical/5245",
    },
    {
      label: "PubChem, US National Library of Medicine — Benzyl acetate (CID 8785)",
      href: "https://pubchem.ncbi.nlm.nih.gov/compound/8785",
    },
    {
      label: "ISO 279:1998 — Essential oils, determination of relative density at 20 °C",
      href: "https://www.iso.org/standard/25308.html",
    },
    {
      label: "ISO 280:1998 — Essential oils, determination of refractive index",
      href: "https://www.iso.org/standard/25309.html",
    },
    {
      label: "ASTM D1209 — Standard test method for color of clear liquids (platinum-cobalt scale)",
      href: "https://store.astm.org/d1209-25.html",
    },
  ],
  faqs: [
    {
      question: "What is the difference between a typical COA and a lot COA?",
      answer:
        "A typical COA, or typical analysis, describes the product in general and carries no lot number. A lot COA reports the actual results for one lot and carries that lot's number and dates. Use a typical COA to shortlist a supplier, but release incoming material only against the lot COA that matches the drums you received.",
    },
    {
      question: "Is GC area % the same as purity?",
      answer:
        "Not exactly. GC area % is the main peak's share of the total peak area, and it assumes every component gives the same detector response. It does not see water or non-volatile residues. Assay by weight uses a calibrated standard and gives a mass fraction. Ask which one a COA reports before comparing suppliers.",
    },
    {
      question: "Should a COA for aroma chemicals include heavy metals?",
      answer:
        "Only where your grade or market requires it, for example some food, flavour or regulated uses. Many fragrance-grade COAs do not include heavy metals. If you need them, name the elements and the method in your specification. Then ask for the result and the testing laboratory on the lot COA.",
    },
    {
      question: "Can a trader issue a certificate of analysis?",
      answer:
        "Yes, but the certificate should show who tested the lot. ICH Q7 says a COA re-issued by an agent or broker should name the testing laboratory. It should also refer to the original manufacturer and the original batch certificate, with a copy attached. If your quality system follows ICH Q7 or the WHO model, state that in your enquiry.",
    },
    {
      question: "How long is a COA valid?",
      answer:
        "A COA has no validity period of its own. It describes the lot at the time of testing. The retest or expiry date printed on the COA shows how long the lot is expected to stay within specification under the stated storage conditions. After the retest date, the lot should be re-examined before use.",
    },
  ],
}

export default guide
