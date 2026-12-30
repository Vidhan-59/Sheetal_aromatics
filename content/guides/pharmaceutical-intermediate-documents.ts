import type { Guide } from "@/lib/content/guides"

const guide: Guide = {
  slug: "pharmaceutical-intermediate-documents",
  /** H1. Contains the primary keyword. */
  title:
    "Pharmaceutical intermediate supplier documents: the COA, specification and impurity statements to ask for when buying from India",
  /** Title tag, max 60 characters, primary keyword near the start. */
  seoTitle: "Pharmaceutical Intermediate Supplier Documents Checklist",
  /** The main query answered directly in 40–60 words. */
  quickAnswer: {
    question: "Which documents should a pharmaceutical intermediate supplier provide?",
    answer:
      "Ask a pharmaceutical intermediate supplier for a lot COA with assay and related substances. Add the specification, method of analysis, SDS and certificate of origin. Depending on your use, add statements on residual solvents (ICH Q3C), elemental impurities (ICH Q3D), nitrosamine risk and TSE/BSE, plus an end-use declaration.",
  },
  /** Meta description, 140–155 characters. */
  description:
    "Pharmaceutical intermediate supplier documents to ask for: COA, specification, residual solvent, elemental impurity, nitrosamine and TSE/BSE statements.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  author: "vidhan-shah",
  readingMinutes: 11,
  audience:
    "Procurement, quality assurance and regulatory teams at API producers, contract manufacturers and fine-chemical companies, mainly overseas, who buy pharmaceutical intermediates from suppliers in India.",
  sections: [
    {
      heading: "Key takeaways",
      paragraphs: [],
      list: [
        "The core pharmaceutical intermediate supplier documents are a lot COA, the specification, the method of analysis, an SDS and a certificate of origin.",
        "Impurity statements (residual solvents under ICH Q3C, elemental impurities under ICH Q3D, nitrosamine risk, TSE/BSE) depend on where the material sits in your route. Ask for them by name.",
        "ICH Q7 GMP applies from the point where the API starting material enters the process. Whether your intermediate is before or after that point changes the documents you need.",
        "A trader's COA should name the laboratory that tested the lot and refer to the original batch certificate.",
        "Some intermediates are on national precursor or control lists. Check your own country's lists, and expect a responsible supplier to ask for the end use.",
      ],
    },
    {
      heading: "Which documents should a pharmaceutical intermediate supplier provide?",
      paragraphs: [
        "A pharmaceutical intermediate supplier should provide a lot certificate of analysis (COA), the specification and the method of analysis. Add a safety data sheet (SDS) and, for export, a certificate of origin. Those five documents let your quality team release the lot and your customs broker clear it.",
        "API producers usually need more than those five documents. Your regulatory filing asks what solvents, catalysts and reagents the route uses. It also asks whether any of them create a risk in the final drug substance. Those answers come as written statements from the supplier. This guide explains each one and when you need it.",
        "This guide is for buyers of synthesis intermediates such as diphenyl acetonitrile, diphenyl acetic acid and 2-phenyl butyric acid. If you already have a specification for one of these materials, you can request a quote, COA or sample at sheetalaromatics.com/request-a-quote.",
      ],
    },
    {
      heading: "The pharmaceutical intermediate document matrix: what each document shows and when you need it",
      paragraphs: [
        "The table lists the documents buyers of pharmaceutical intermediates ask for most often. It shows what each document proves, who normally issues it, and the point in the buying process when you need it. Not every buyer needs every row.",
      ],
      table: {
        caption: "Pharmaceutical intermediate supplier documents: content, issuer and timing",
        columns: ["Document", "What it shows", "Who issues it", "When buyers need it"],
        rows: [
          [
            "Lot certificate of analysis (COA)",
            "Batch number, test date, each specification limit beside the result: identity, assay (HPLC or GC), related substances, water, residue",
            "The producer's quality laboratory, or a named testing laboratory",
            "Before dispatch for each lot; a recent lot COA at quotation stage",
          ],
          [
            "Specification",
            "Every test, its limit and its method, agreed between buyer and supplier",
            "Agreed by buyer and supplier; usually based on the buyer's own document",
            "Before the quotation is final",
          ],
          [
            "Method of analysis",
            "How each test on the COA is run: column, conditions, system suitability, calculation",
            "The producer's quality laboratory",
            "Before qualification, so your laboratory can repeat the tests",
          ],
          [
            "Safety data sheet (SDS)",
            "Hazard classification, handling, storage, first aid and transport information",
            "The producer or supplier",
            "Before the first order and with each shipment",
          ],
          [
            "Certificate of origin",
            "That the goods originate in India",
            "An authorised issuing body in India, on the exporter's application",
            "At import clearance; also for trade-agreement tariff claims and letters of credit",
          ],
          [
            "Residual solvents statement (ICH Q3C)",
            "Which solvents are used or could be present, by ICH class, and whether each is tested",
            "The producer, passed on by the supplier",
            "At supplier qualification; again if the route changes",
          ],
          [
            "Elemental impurities statement or risk assessment (ICH Q3D)",
            "Which metals or catalysts are intentionally added, and any other likely elemental sources",
            "The producer, passed on by the supplier",
            "At supplier qualification, for your drug product risk assessment",
          ],
          [
            "Nitrosamine risk statement",
            "Whether nitrosating agents, secondary or tertiary amines, or recovered materials are used in the route",
            "The producer, passed on by the supplier",
            "At supplier qualification, for your nitrosamine risk evaluation",
          ],
          [
            "TSE/BSE statement",
            "Whether any material of animal origin is used in the route",
            "The producer, passed on by the supplier",
            "At supplier qualification, mainly for European filings",
          ],
          [
            "End-use or end-user declaration",
            "Who will use the material and for what purpose",
            "The buyer, signed for the supplier",
            "Before the order, for sensitive or listed chemicals",
          ],
        ],
      },
    },
    {
      heading: "Is your material an intermediate or a regulatory starting material?",
      paragraphs: [
        "The answer decides how much documentation you need. ICH Q7, the GMP guide for active pharmaceutical ingredients, applies from the point where the \"API starting material\" enters the process. Steps before that point are outside the guide.",
        "ICH Q7 defines an API starting material as a raw material, intermediate or API that is incorporated as a significant structural fragment into the API. The API producer must designate that point and document why. ICH Q11 and its 2017 questions and answers explain how regulators expect a starting material to be justified. A material sold as an article of commerce can still be designated as a starting material.",
        "In practice, two cases arise. If the intermediate is used before your designated starting material, a COA, specification and SDS are often enough. If the material is your registered starting material, or an intermediate after that point, your quality system will need tighter change control, impurity data and supplier qualification. Tell the supplier which case applies at enquiry stage.",
      ],
    },
    {
      heading: "What should the lot COA for a pharmaceutical intermediate show?",
      paragraphs: [
        "The lot COA for a pharmaceutical intermediate should show the batch number, the test date, each limit from the agreed specification and the result beside it. The assay and the related-substances result carry most weight, so the method behind them matters as much as the numbers.",
        "For most solid intermediates, the assay is measured by HPLC or GC. Related substances are the known and unknown impurities seen in the same chromatographic run. Ask for the chromatogram of the lot when you qualify a new source, so your laboratory can compare peaks with its own results. Our guide to reading a COA explains area % and assay by weight in more detail.",
      ],
      list: [
        "Product name, CAS number and lot number, matching the drum labels",
        "Manufacturing and retest or expiry date",
        "Appearance and identity (for example IR against a reference)",
        "Assay, with the method (HPLC or GC) and the basis of the result",
        "Related substances: each named impurity, any unknown impurity and the total",
        "Water by Karl Fischer, or loss on drying",
        "Residue on ignition (sulphated ash), where specified",
        "Residual solvents, where you have asked for them to be tested",
        "Name of the testing laboratory, date and authorised signature",
      ],
    },
    {
      heading: "What should a pharmaceutical intermediate specification include?",
      paragraphs: [
        "A pharmaceutical intermediate specification should name every test, the acceptance limit and the method. Set the limits from your own process and the impurity profile you can tolerate downstream, not from a catalogue. The checklist below has no values on purpose: the right limits depend on your route.",
      ],
      table: {
        caption: "Specification checklist for a pharmaceutical intermediate (limits to be set by the buyer)",
        columns: ["Parameter", "What to define", "Usual method", "Why it matters"],
        rows: [
          ["Appearance", "Form and colour range", "Visual", "A colour change is an early sign of a different route or degradation"],
          ["Identity", "Match to a reference spectrum or standard", "IR; HPLC retention time", "Confirms you received the right isomer or analogue"],
          ["Assay", "Minimum purity and the basis (area % or weight/weight)", "HPLC or GC; titration for acids", "Sets the usable content of each kilogram"],
          ["Related substances", "Named impurities, any unknown impurity and total, each with a limit", "HPLC or GC", "Impurities can carry through to the API"],
          ["Water or loss on drying", "Maximum content", "Karl Fischer; LOD", "Matters before water-sensitive steps"],
          ["Residue on ignition", "Maximum content, if needed", "Sulphated ash", "Shows inorganic residues such as salts"],
          ["Residual solvents", "Which solvents to test, if any", "Headspace GC", "Links to your ICH Q3C assessment"],
          ["Elemental impurities", "Which elements to test, if any", "ICP-MS or ICP-OES", "Links to your ICH Q3D risk assessment"],
          ["Packing and retest period", "Pack type, liner and retest interval", "Not applicable", "Protects the material between dispatch and use"],
        ],
      },
    },
    {
      heading: "What do the residual solvents, elemental impurities and nitrosamine statements cover?",
      paragraphs: [
        "These three statements tell you whether the route used to make the intermediate could leave a risk in your drug substance. Each one links to an international guideline that sets limits for the final product, so the supplier's job is to give you accurate route information.",
        "Residual solvents: ICH Q3C groups solvents into Class 1 (to be avoided), Class 2 (to be limited) and Class 3 (low toxic potential). A residual solvents statement lists the solvents used in the route, or present by other means, by class. Ask whether each one is tested on the lot or controlled by the process.",
        "Elemental impurities: ICH Q3D sets permitted daily exposures for elements in the drug product. The drug product maker must assess every source, including the drug substance and its intermediates. Ask the supplier which metal catalysts or reagents are intentionally added in the route.",
        "Nitrosamines: the US FDA guidance Control of Nitrosamine Impurities in Human Drugs (Revision 2, September 2024) lists root causes of these impurities in APIs. They include amines meeting nitrite under acidic conditions, raw materials already containing nitrosamines, recovered solvents, reagents and catalysts, and quenching steps. In the EU, EMA publishes a questions-and-answers document for marketing authorisation holders, at Revision 24 in November 2026. A nitrosamine statement answers whether those risk factors are present in the intermediate's route.",
        "EMA also revised its guideline on the chemistry of active substances in 2026, with more on N-nitrosamines and on starting materials. Check the current versions on the regulators' websites before you write your questionnaire, because these documents are updated often.",
      ],
    },
    {
      heading: "When do you need a TSE/BSE statement or an end-use declaration?",
      paragraphs: [
        "A TSE/BSE statement confirms whether any material of animal origin is used to make the intermediate. Buyers filing in Europe usually ask for one, because EMA's note for guidance EMA/410/01 covers the risk of transmitting animal spongiform encephalopathy agents through medicines. For a fully synthetic intermediate, the statement usually confirms that no animal-derived material is used. The producer must confirm that for the actual route.",
        "An end-use or end-user declaration is signed by the buyer. It states who will use the material and for what purpose. Suppliers ask for one for sensitive or listed chemicals, and some import authorities require one. Expect the question even for unlisted intermediates, because the supplier must still screen each order.",
      ],
    },
    {
      heading: "How does a trader supply documents from the producing source?",
      paragraphs: [
        "A trader supplies the documents issued by the producing source, and should show who tested the lot. ICH Q7 (section 11.44) says a certificate re-issued by an agent or broker should name the laboratory that performed the analysis. The certificate should also refer to the original manufacturer and the original batch certificate.",
        "ICH Q7 section 17 also covers agents, brokers and traders. It expects them to pass on quality and regulatory information between the manufacturer and the customer, and to state the original batch numbers. The FDA nitrosamine guidance also asks API makers to record each intermediate supplier and, if different, the manufacturer. If your quality system works to these guides, say so in your first enquiry. Ask in particular for:",
      ],
      list: [
        "The name of the laboratory that tested the lot, on the COA",
        "The original batch reference, so the COA can be traced to the producer's batch record",
        "The chromatogram of the lot, if your qualification needs one",
        "Advance notice of any change of source or route, agreed in writing",
        "Which further documents and statements can be provided, confirmed before you order",
      ],
    },
    {
      heading: "Are some pharmaceutical intermediates controlled as drug precursors?",
      paragraphs: [
        "Yes, some pharmaceutical intermediates are on national precursor or control lists, so check before you order. Lists differ by country and change over time. Examples include the US DEA List I and List II chemicals (21 CFR 1310.02), the EU drug precursor Regulation (EC) 273/2004, and India's NDPS controlled substances.",
        "Similar names do not mean similar status. Diphenylacetonitrile (CAS 86-29-3), for example, is not on the US, EU or Indian lists checked in our diphenylacetonitrile guide, while a related methadone intermediate is controlled. Check the CAS number against your own country's current lists. A responsible supplier asks for the end use and the end user before quoting a sensitive material, and may decline the order.",
      ],
    },
    {
      heading: "Buying pharmaceutical intermediates from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics is a supplier and exporter of aromatic and specialty chemicals in Ahmedabad, India, operating since 2005. The firm is mainly a trader: it sources the catalogue rather than manufacturing it. Its pharma intermediates include 2-Mercapto-5-Methoxybenzimidazole (CAS 37052-78-1), supplied against the buyer's own specification. They also include Diphenyl Acetonitrile (CAS 86-29-3), Diphenyl Acetic Acid (CAS 117-34-0), 2,2-Diphenyl-4-Bromo Butyronitrile (CAS 39186-58-8) and 2-Phenyl Butyric Acid (CAS 90-27-7). Each is a solid, with a typical grade of 98%+.",
        "Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms. They carry the COA, SDS, certificate of origin and shipping documents. For any other document in the matrix above, state what you need; availability is confirmed for each enquiry. Custom packaging, private labelling and custom manufacturing to your specification are available, and sample terms are confirmed for each enquiry.",
        "To get a quotation with the right documents in one round, send:",
      ],
      list: [
        "Product name and CAS number",
        "Your specification, with methods, or the checklist above with your limits filled in",
        "Whether the material is used before or as your designated API starting material",
        "The documents and statements you need, named one by one",
        "Quantity, pack size, destination port and preferred Incoterm",
        "The end use and the end user's company name",
        "Request a quote, COA or sample at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: [
    "2-mercapto-5-methoxybenzimidazole",
    "diphenyl-acetonitrile",
    "diphenyl-acetic-acid",
    "2-2-diphenyl-4-bromo-butyronitrile",
    "2-phenyl-butyric-acid",
  ],
  relatedGuides: [
    "benzhydryl-thioacetamide-supplier-india",
    "chemical-quotation-checklist",
    "coa-aroma-chemicals",
    "importing-chemicals-from-india",
    "diphenylacetonitrile-supplier-india",
  ],
  relatedIndustries: ["pharmaceutical", "chemical-synthesis"],
  relatedCategories: ["pharma-intermediates"],
  sources: [
    {
      label: "ICH Q7: Good Manufacturing Practice Guide for Active Pharmaceutical Ingredients (sections 1.3, 11.4 and 17)",
      href: "https://database.ich.org/sites/default/files/Q7%20Guideline.pdf",
    },
    {
      label: "US FDA: Q11 Development and Manufacture of Drug Substances, Questions and Answers (ICH Step 4 2017; FDA edition February 2018)",
      href: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q11-development-and-manufacture-drug-substances-questions-and-answers-chemical-entities-and",
    },
    {
      label: "European Medicines Agency: ICH Q3C (R9) Residual solvents, scientific guideline",
      href: "https://www.ema.europa.eu/en/ich-q3c-r9-residual-solvents-scientific-guideline",
    },
    {
      label: "European Medicines Agency: ICH Q3D Elemental impurities, scientific guideline",
      href: "https://www.ema.europa.eu/en/ich-q3d-elemental-impurities",
    },
    {
      label: "US FDA: Control of Nitrosamine Impurities in Human Drugs, guidance for industry (Revision 2, September 2024)",
      href: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/control-nitrosamine-impurities-human-drugs",
    },
    {
      label: "European Medicines Agency: Nitrosamine impurities, guidance for marketing authorisation holders (Q&A EMA/409815/2020)",
      href: "https://www.ema.europa.eu/en/human-regulatory-overview/post-authorisation/referral-procedures-human-medicines/nitrosamine-impurities/nitrosamine-impurities-guidance-marketing-authorisation-holders",
    },
    {
      label: "European Medicines Agency: Guideline on the chemistry of active substances (revised 2026)",
      href: "https://www.ema.europa.eu/en/chemistry-active-substances-chemistry-new-active-substances-scientific-guideline",
    },
    {
      label: "European Medicines Agency: Minimising the risk of transmitting animal spongiform encephalopathy agents via medicinal products (EMA/410/01 rev.3)",
      href: "https://www.ema.europa.eu/en/minimising-risk-transmitting-animal-spongiform-encephalopathy-agents-human-veterinary-medicinal-products-scientific-guideline",
    },
    {
      label: "US Code of Federal Regulations, 21 CFR 1310.02: DEA List I and List II chemicals",
      href: "https://www.ecfr.gov/current/title-21/section-1310.02",
    },
  ],
  faqs: [
    {
      question: "Does ICH Q7 GMP apply to pharmaceutical intermediates?",
      answer:
        "ICH Q7 applies from the point where the API starting material enters the process. Intermediates made after that point fall under the guide. Intermediates used before it do not. The API producer designates the starting material and documents the reason, so ask your regulatory team which case applies.",
    },
    {
      question: "What is the difference between a COA and a specification?",
      answer:
        "A specification lists the tests, limits and methods agreed between buyer and supplier. A COA reports the results for one lot against that specification. The specification is agreed once and changed under control. A new COA comes with every lot.",
    },
    {
      question: "Why does an API producer ask an intermediate supplier for a nitrosamine statement?",
      answer:
        "Regulators expect drug makers to assess nitrosamine risk across the whole manufacturing route. Intermediates can bring risk factors such as nitrosating agents, amines or recovered solvents. The supplier's statement tells the API producer whether those factors are present, so the producer can complete its own risk evaluation.",
    },
    {
      question: "Can a trader provide a COA for a pharmaceutical intermediate?",
      answer:
        "Yes. A trader supplies the COA from the producing source. ICH Q7 says a re-issued certificate should name the laboratory that performed the analysis and refer to the original batch certificate. State in your enquiry if your quality system needs those details.",
    },
    {
      question: "Is a TSE/BSE statement needed for a synthetic intermediate?",
      answer:
        "Many buyers ask for one anyway, especially for European filings. For a fully synthetic route, the TSE/BSE statement usually confirms that no material of animal origin is used. Ask for the statement at supplier qualification, so it is in your file before the first commercial order.",
    },
  ],
}

export default guide
