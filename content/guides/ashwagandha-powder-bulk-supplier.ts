import type { Guide } from "@/lib/content/guides"

/**
 * DRAFT. Not on the site until published with: npm run blog:publish -- ashwagandha-powder-bulk-supplier
 * Rules: blog/site-profile.md and .claude/commands/blog-post.md. Check with: npm run blog:check -- blog/drafts/2026-12-21-ashwagandha-powder-bulk-supplier.ts
 */
const guide: Guide = {
  slug: "ashwagandha-powder-bulk-supplier",
  /** H1. Contains the primary keyword. */
  title: "Ashwagandha powder bulk supplier: the root powder specification importers ask for",
  /** Title tag, max 60 characters, primary keyword near the start. */
  seoTitle: "Ashwagandha Powder Bulk Supplier: Root Powder Specs",
  /** The main query answered directly in 40–60 words. */
  quickAnswer: {
    question: "What should you ask an ashwagandha powder bulk supplier for?",
    answer:
      "Ask for root-only Withania somnifera powder with a written specification. It should state the plant part, mesh, moisture, total ash, acid-insoluble ash and foreign matter. Add withanolide content with its named test method, plus heavy metals, microbial counts and pesticide residues. Request a batch COA, and check your own market's rules on ashwagandha first.",
  },
  /** Meta description, 140–155 characters. */
  description:
    "Ashwagandha root powder in bulk: root vs leaf, the specification importers ask for, withanolide test methods, contaminant tests, documents and packing.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  author: "vidhan-shah",
  readingMinutes: 10,
  audience:
    "Importers, brand owners and procurement teams at supplement, Ayurvedic and food companies outside the EU who buy bulk ashwagandha root powder from India.",
  sections: [
    {
      heading: "Key takeaways",
      paragraphs: [],
      list: [
        "Specify root-only powder of Withania somnifera. India now permits only the root and its extracts in Ayush products and in regulated food products, under April 2026 directions.",
        "A useful ashwagandha powder specification names a limit and a test method for each parameter: mesh, moisture, ash, acid-insoluble ash, foreign matter and withanolide content.",
        "Withanolide figures from gravimetric, spectrophotometric and HPLC methods are not interchangeable. Compare suppliers only on the same method.",
        "Heavy metals, microbial counts and pesticide residues are set by the destination market. Name the regulation you buy to.",
        "Root powder and standardised extract are different articles of trade, with different specifications and different monographs.",
      ],
    },
    {
      heading: "Root, leaf or root-and-leaf: which ashwagandha powder are you buying?",
      paragraphs: [
        "Ashwagandha powder bought for supplements and Ayurvedic products should be milled from the dried root of Withania somnifera (L.) Dunal only. Leaf and stem can be milled into a powder that looks similar, so the plant part must be written into the specification and the contract.",
        "Plant part matters for three reasons. First, the pharmacopoeial monographs that buyers test against describe the root. Second, regulators have begun to separate root from leaf. Third, leaf added to root powder is a documented form of adulteration.",
        "In India, the Food Safety and Standards Authority of India (FSSAI) issued an advisory on 16 April 2026. It states that only the roots of ashwagandha and their extracts are permitted under Schedule IV of the 2016 health-supplement and nutraceutical regulations. It also states that leaves are not permitted in crude, extract or any other form. The same advisory records a Ministry of Ayush letter of 15 April 2026 directing Ayush manufacturers to use only the root and its extracts.",
        "The Botanical Adulterants Prevention Program (BAPP), run by the American Botanical Council and partners, published a bulletin on ashwagandha root adulteration in January 2019. It describes leaf and stem material added to root powders and root extracts. The bulletin notes that leaf and root share some withanolides, so a test for those markers alone may not detect added leaf. It points to methods such as HPTLC fingerprinting to show leaf material.",
      ],
      table: {
        caption: "Ashwagandha root powder, leaf powder and root-and-leaf blends compared as traded materials",
        columns: ["Material", "What it is", "How buyers check it", "Note for importers"],
        rows: [
          [
            "Root powder",
            "Dried root of Withania somnifera, milled to a stated mesh",
            "Microscopy, HPTLC fingerprint against a root reference, withanolide profile",
            "The form described by the USP and Indian pharmacopoeial monographs; what most supplement specifications ask for",
          ],
          [
            "Leaf powder",
            "Dried leaf of the same plant, milled",
            "Different microscopic features and withanolide pattern from root",
            "Not permitted in Ayush products or FSSAI-regulated foods in India since April 2026",
          ],
          [
            "Root-and-leaf blend",
            "Root powder with leaf or stem added",
            "Detected by fingerprinting, not by a single marker assay",
            "Must be declared if supplied; undeclared leaf is adulteration",
          ],
        ],
      },
    },
    {
      heading: "What specification do importers ask an ashwagandha powder bulk supplier for?",
      paragraphs: [
        "Importers ask an ashwagandha powder bulk supplier for a specification that pairs every limit with a test method. Without the method, two figures for the same parameter cannot be compared. The table below lists the parameters importers usually include and why each one matters.",
        "Limit values are left out on purpose. Set them from the monograph or regulation you buy to. Examples are the USP–NF monograph for powdered ashwagandha root and the Ayurvedic Pharmacopoeia of India (API). If you are building a specification now, you can request a quote, COA or sample at sheetalaromatics.com/request-a-quote.",
      ],
      table: {
        caption: "Ashwagandha root powder specification: parameters, usual methods and why they matter",
        columns: ["Parameter", "What to state", "Usual method or reference", "Why it matters"],
        rows: [
          [
            "Botanical name and plant part",
            "Withania somnifera (L.) Dunal, root only",
            "Macroscopy and microscopy; HPTLC fingerprint",
            "Defines identity and excludes leaf and stem",
          ],
          [
            "Appearance, colour, odour",
            "Description agreed against a retained sample",
            "Visual and sensory",
            "A first check on each lot at receipt",
          ],
          [
            "Particle size (mesh)",
            "Percentage passing a named sieve",
            "Sieve analysis",
            "Controls flow for capsule filling and blending",
          ],
          [
            "Moisture or loss on drying",
            "Maximum percentage",
            "Loss on drying, as in the monograph",
            "Affects storage life and microbial growth",
          ],
          [
            "Total ash",
            "Maximum percentage",
            "Pharmacopoeial or WHO ash method",
            "Indicates mineral matter, including soil",
          ],
          [
            "Acid-insoluble ash",
            "Maximum percentage",
            "Pharmacopoeial or WHO method",
            "Mainly measures sand and silica from poor cleaning",
          ],
          [
            "Foreign organic matter",
            "Maximum percentage",
            "Pharmacopoeial or WHO method",
            "Stem, leaf and other plant parts",
          ],
          [
            "Extractive values",
            "Minimum alcohol- and water-soluble extractive, if you use them",
            "API or WHO method",
            "A simple consistency check between lots",
          ],
          [
            "Withanolide content",
            "Range or minimum, with the named method",
            "HPLC against reference standards (as in USP), or another stated method",
            "Only comparable between lots tested by the same method",
          ],
          [
            "Heavy metals",
            "Lead, cadmium, arsenic and mercury",
            "ICP-MS or AAS",
            "Limits are set by the destination market",
          ],
          [
            "Microbial limits",
            "Total aerobic count, yeast and mould, named pathogens",
            "Pharmacopoeial microbial tests",
            "Limits depend on the final product and market",
          ],
          [
            "Pesticide residues",
            "Screen and limits named by regulation",
            "GC-MS/MS and LC-MS/MS multi-residue methods",
            "Common reason for rejection at import",
          ],
        ],
      },
    },
    {
      heading: "Why do withanolide results differ between test methods?",
      paragraphs: [
        "Withanolide results differ because each method measures something different. A gravimetric method weighs a fraction extracted with solvents. A spectrophotometric method reads the absorbance of a whole class of compounds. HPLC separates and quantifies named withanolides against reference standards.",
        "The USP–NF approach for ashwagandha root uses HPLC with USP reference standards, including withanolide A and withanoside IV. It reports the result on the dried basis. A gravimetric or spectrophotometric figure for the same lot is not a substitute for that number.",
        "Labelled figures need checking too. A 2025 study in the journal Electrophoresis measured withanolides and withanosides in commercial ashwagandha products by HPLC with mass spectrometry. The authors reported that measured content deviated from stated specifications by at least a factor of two in most samples.",
        "For an importer, the practical rule is simple. Write the method into the purchase specification, ask for it on every COA, and compare quotations only on the same method. If you test on arrival, tell the supplier which laboratory method you will use.",
      ],
    },
    {
      heading: "Ashwagandha root powder or extract: which do you need?",
      paragraphs: [
        "Ashwagandha root powder is the whole dried root, milled; nothing is removed. An ashwagandha extract is made by extracting the root with a solvent, concentrating it and usually standardising it to a stated withanolide content. The two are separate articles of trade, and the USP–NF has a separate monograph for powdered ashwagandha root extract.",
        "Root powder suits capsule filling, tablets, churna and blends where the label declares root powder. Extract suits products that declare an extract and a standardised marker. Do not compare a root powder's withanolide figure with an extract's figure, because the extract is a concentrate.",
        "Sheetal Aromatics lists Ashwagandha (dried root) and Ashwagandha Powder (milled root) in its catalogue. It does not list ashwagandha extracts as catalogue products. Whole root suits buyers who mill or extract in-house.",
      ],
    },
    {
      heading: "Which markets restrict ashwagandha, and what should importers check?",
      paragraphs: [
        "Ashwagandha rules differ by market and are changing, so check the destination country's current rules before you place an order. The points below were checked against official sources in December 2026. They describe food and supplement rules, not medicine rules.",
      ],
      list: [
        "India: FSSAI's advisory of 16 April 2026 permits only the root and its extracts in health supplements and nutraceuticals, and not leaves in any form.",
        "Denmark: the Danish guidance on food supplements (VEJ nr 9488 of 28 June 2024) records a 2021 appeal-board decision. That decision upheld a ban on marketing two food supplements containing Withania somnifera. It cites a DTU Food Institute risk assessment of 15 May 2020.",
        "Netherlands: a draft decree notified to the European Commission (TRIS 2026/0486/NL) proposed restricting non-root parts in food supplements. The TRIS database shows the notification as withdrawn in December 2026.",
        "European Union: ashwagandha has no harmonised EU rule. Regulation (EC) No 1925/2006, Article 8, is the procedure the Commission can use to restrict a substance after an EFSA assessment.",
        "United Kingdom: the Food Standards Agency published a summary of its call for evidence on ashwagandha food supplements on 25 June 2026. It passed the evidence to the Committee on Toxicity for a risk assessment.",
      ],
    },
    {
      heading: "What documents and packing should an ashwagandha powder shipment have?",
      paragraphs: [
        "An export shipment of ashwagandha root powder from India normally travels with a batch COA and a certificate of origin. Shipping papers include the commercial invoice, packing list and bill of lading. Your importing country may also ask for a phytosanitary certificate or other plant-health documents. State that requirement in the enquiry so it is confirmed before the order.",
        "Ask for the COA of the exact lot shipped, not a typical analysis. The COA should show the batch number, the test date, each agreed limit, the result and the method. Where you need third-party tests for heavy metals, microbes or pesticides, name the laboratory or the accreditation you accept.",
        "Root powder takes up moisture, so packing matters. Agree the pack size, an inner food-grade liner and an outer bag or drum suited to sea freight. Agree labelling with the botanical name, plant part, batch number and dates. Store the powder sealed, cool and dry, away from strong odours.",
        "Ashwagandha root powder is generally classified under HS heading 1211, which covers plants and parts of plants used in pharmacy and similar purposes. Confirm the full national tariff code with your customs broker before shipping.",
      ],
    },
    {
      heading: "Buyer checklist for an ashwagandha powder enquiry",
      paragraphs: [
        "Use this checklist to get a comparable quotation in one round. It turns the specification above into the details a supplier needs.",
      ],
      table: {
        caption: "Ashwagandha root powder enquiry checklist for importers",
        columns: ["Item", "What to send", "Why the supplier needs it"],
        rows: [
          ["Material", "Ashwagandha root powder, Withania somnifera, root only", "Excludes leaf and stem and fixes the article of trade"],
          ["Standard", "USP–NF, API or your in-house specification, with the edition", "Sets the tests and limits to quote against"],
          ["Mesh", "Sieve size and percentage passing", "Decides milling and sieving"],
          ["Withanolides", "Required figure and the test method, or not required", "Changes the lot selection and the testing cost"],
          ["Contaminants", "Heavy metals, microbial and pesticide limits, and the regulation", "Decides which tests and laboratory are needed"],
          ["Quantity", "Trial lot or regular supply, quantity per shipment", "Planning of lots and batch consistency"],
          ["Packing and label", "Pack size, liner, labelling, private label if needed", "Packing and label approval before dispatch"],
          ["Shipping", "Destination port, Incoterm, documents your customs needs", "Lets the quotation include the right costs and paperwork"],
        ],
      },
    },
    {
      heading: "Sourcing Ashwagandha Powder from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics is a supplier and exporter in Ahmedabad, India, operating since 2005 and exporting to 5+ countries. The firm is mainly a trader: it sources the catalogue rather than manufacturing it. Its registrations are GST No. 24ABEFS0254K1Z9 and IEC No. 0805014608.",
        "The Ayurvedic Products catalogue lists Ashwagandha Powder, the milled root of Withania somnifera, in natural grade. It also lists Ashwagandha as dried root, whole or cut, for buyers who mill or extract themselves. Shilajit Powder at 3%, 5% or 7% fulvic acid is in the same range, for brands that buy several Ayurvedic raw materials together.",
        "Each enquiry is quoted against your specification, and the final specification is confirmed per lot. Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms. They travel with the COA, SDS, certificate of origin and shipping documents. Custom packaging and private labelling are available, and sample terms are confirmed for each enquiry.",
        "To get a firm quotation, send the checklist items above. Request a quote, COA or sample at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: ["ashwagandha-powder", "ashwagandha", "shilajit-powder"],
  relatedGuides: ["importing-chemicals-from-india", "chemical-quotation-checklist"],
  relatedIndustries: ["ayurveda-and-nutraceuticals", "food-and-beverage"],
  relatedCategories: ["ayurvedic-products"],
  sources: [
    {
      label: "FSSAI advisory, 16 April 2026: non-use of ashwagandha (Withania somnifera) leaves in food products (F. No. RCD-15001/11/2021)",
      href: "https://fssai.gov.in/upload/advisories/2026/04/69e0d84fcac2fAdvisory%20on%20non%20use%20of%20ashwagandha%20leaves%20in%20crude%20or%20extract%20or%20any%20other%20form%20in%20food%20products-%20reg.pdf",
    },
    { label: "USP–NF: Ashwagandha Root Powder monograph (dietary supplement monographs)", href: "https://doi.usp.org/USPNF/USPNF_M2788_02_01.html" },
    { label: "World Health Organization: Quality control methods for herbal materials (2011)", href: "https://www.who.int/publications/i/item/9789241500739" },
    { label: "Pharmacopoeia Commission for Indian Medicine & Homoeopathy: Ayurvedic Pharmacopoeia of India", href: "https://pcimh.gov.in" },
    {
      label: "ABC-AHP-NCNPR Botanical Adulterants Prevention Program: ashwagandha root and root extract bulletin (January 2019)",
      href: "https://www.globenewswire.com/de/news-release/2019/01/15/1692564/0/en/ABC-AHP-NCNPR-Botanical-Adulterants-Prevention-Program-Publishes-Ashwagandha-Root-and-Root-Extract-Bulletin.html",
    },
    {
      label: "Electrophoresis (2025): determination of withanolides and withanosides in ashwagandha products by HPLC-DT-IM-QTOF-MS",
      href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC11952284/",
    },
    { label: "Retsinformation (Denmark): Vejledning om kosttilskud, VEJ nr 9488 of 28 June 2024", href: "https://www.retsinformation.dk/eli/retsinfo/2024/9488" },
    { label: "European Commission TRIS: notification 2026/0486/NL (Netherlands)", href: "https://technical-regulation-information-system.ec.europa.eu/en/notification/28581" },
    { label: "EUR-Lex: Regulation (EC) No 1925/2006 on the addition of vitamins, minerals and certain other substances to foods", href: "https://eur-lex.europa.eu/eli/reg/2006/1925/oj" },
    {
      label: "UK Food Standards Agency: summary of responses to call for evidence on ashwagandha (25 June 2026)",
      href: "https://www.gov.uk/government/consultations/summary-of-responses-to-call-for-evidence-on-ashwagandha/summary-of-responses-to-call-for-evidence-on-ashwagandha",
    },
    { label: "International Chamber of Commerce: Incoterms 2020", href: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/" },
  ],
  faqs: [
    {
      question: "Is ashwagandha powder made from the root or the leaf?",
      answer:
        "Ashwagandha powder for supplements and Ayurvedic products is normally milled from the dried root of Withania somnifera only. Leaf powder exists, but India's FSSAI and Ministry of Ayush permit only the root and its extracts. Write \"root only\" into your specification and ask the supplier how root identity is checked.",
    },
    {
      question: "What mesh size is ashwagandha root powder supplied in?",
      answer:
        "Ashwagandha root powder is milled to the mesh the buyer specifies. Capsule fillers often want a finer, free-flowing powder, and churna or blending users may accept a coarser grade. State the sieve size and the percentage that must pass it, so the mesh can be checked on the COA.",
    },
    {
      question: "Can withanolide results from different laboratories be compared?",
      answer:
        "Withanolide results can be compared only when both laboratories use the same method. HPLC against reference standards, gravimetric methods and spectrophotometric methods measure different things and give different numbers. Name the method in your specification and ask for it on the COA of each lot.",
    },
    {
      question: "Is ashwagandha root powder the same as ashwagandha extract?",
      answer:
        "No. Ashwagandha root powder is the dried root, milled, with nothing removed. An ashwagandha extract is a solvent concentrate, usually standardised to a stated withanolide content. The two have separate USP–NF monographs, and their withanolide figures cannot be compared directly.",
    },
    {
      question: "What documents come with an ashwagandha powder export from India?",
      answer:
        "Expect a batch COA, the commercial invoice, the packing list, a certificate of origin and the bill of lading. Some importing countries also ask for a phytosanitary certificate. Tell the supplier which documents your customs and your own quality team need before the order is confirmed.",
    },
  ],
}

export default guide
