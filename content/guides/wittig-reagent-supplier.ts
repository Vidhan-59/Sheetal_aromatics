import type { Guide } from "@/lib/content/guides"

const guide: Guide = {
  slug: "wittig-reagent-supplier",
  /** H1. Contains the primary keyword. */
  title: "Choosing a Wittig reagent supplier: MTPPB, ETPPB and methoxymethyl phosphonium salts compared",
  /** Title tag, max 60 characters, primary keyword near the start. */
  seoTitle: "Wittig Reagent Supplier Guide: MTPPB, ETPPB, MMPPC",
  /** The main query answered directly in 40–60 words. */
  quickAnswer: {
    question: "What should you check when choosing a Wittig reagent supplier?",
    answer:
      "Check that the supplier offers the right triphenylphosphonium salt for the group you need, such as MTPPB for =CH2, ETPPB for =CHCH3 or the methoxymethyl salt for aldehyde homologation. Then ask for the CAS number, assay and method, moisture limit, melting range, halide identity, a recent batch COA and the SDS.",
  },
  /** Meta description, 140–155 characters. */
  description:
    "Wittig reagent supplier guide: compare MTPPB, ETPPB, methoxymethyl and other phosphonium salts by CAS and ylide, and learn what to specify and store.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  author: "vidhan-shah",
  readingMinutes: 11,
  audience:
    "Process chemists, R&D teams and procurement managers at pharmaceutical API and fine-chemical companies, mainly overseas, who buy triphenylphosphonium salts for Wittig olefination.",
  sections: [
    {
      heading: "Key takeaways",
      paragraphs: [],
      list: [
        "A Wittig reagent supplier sells the stable phosphonium salt, not the ylide. The plant turns the salt into the ylide with a strong base, just before use.",
        "The group on phosphorus decides what the salt installs: MTPPB gives a terminal =CH2, ETPPB gives =CHCH3, and the methoxymethyl salt gives an enol ether that hydrolyses to an aldehyde one carbon longer.",
        "Dryness is the specification that most often matters. Water destroys the strong base and the ylide, so ask for a stated moisture limit and its test method.",
        "Every Wittig reaction makes one mole of triphenylphosphine oxide per mole of alkene. Plan its removal before you scale up, not after.",
        "Company notifications to ECHA classify several of these salts as acutely toxic. The SDS supplied with each lot governs handling and transport.",
      ],
    },
    {
      heading: "What does a Wittig reagent supplier actually sell?",
      paragraphs: [
        "A Wittig reagent supplier sells a quaternary phosphonium salt, which the buyer converts into the reactive ylide at the point of use. In the Wittig reaction, a phosphorus ylide reacts with an aldehyde or ketone. The C=O bond becomes a C=C bond, and triphenylphosphine oxide is released. Most non-stabilised ylides are too reactive to store or ship, so the trade is in their precursor salts.",
        "The salts are made by quaternising triphenylphosphine with an alkyl halide, which gives an alkyltriphenylphosphonium halide. Treating that salt with a strong base removes a proton from the carbon next to phosphorus and forms the ylide. Common bases in the literature include n-butyllithium, sodium hydride, potassium tert-butoxide and sodium or potassium hexamethyldisilazide. Maryanoff and Reitz reviewed the scope, stereochemistry and mechanism in Chemical Reviews (1989).",
        "For a buyer, this means the purchase decision is about the salt: which cation, which halide and how dry. To compare grades against your own route, you can request a quote, COA or sample at sheetalaromatics.com/request-a-quote.",
      ],
    },
    {
      heading: "Which triphenylphosphonium salt installs which group?",
      paragraphs: [
        "Each triphenylphosphonium salt installs the carbon fragment attached to phosphorus, so the target structure chooses the salt. The table below lists the six Wittig precursor salts in the Sheetal Aromatics catalogue. CAS numbers, formulae and molecular weights match the PubChem records listed in the sources (viewed December 2026); molecular weights are calculated from the formula and agree with PubChem to one decimal place.",
        "Methyl triphenyl phosphonium bromide (MTPPB) is the standard methylenation salt. Ethyl triphenyl phosphonium bromide is abbreviated ETPPB in our catalogue and ETPB by some buyers; the iodide (ETPPI) carries the same cation and gives the same ylide. The methoxymethyl salt is listed as MMPPC or MTPC, so always quote the CAS number in an enquiry.",
      ],
      table: {
        caption: "Wittig precursor salts compared: identity, ylide formed and what each installs on a carbonyl group",
        columns: ["Salt (abbreviation)", "CAS", "Formula", "MW (g/mol)", "Ylide formed", "What it installs"],
        rows: [
          [
            "Methyl triphenyl phosphonium bromide (MTPPB)",
            "1779-49-3",
            "C19H18BrP",
            "357.22",
            "Methylenetriphenylphosphorane, Ph3P=CH2 (non-stabilised)",
            "Terminal =CH2 (methylenation); no E/Z isomers",
          ],
          [
            "Ethyl triphenyl phosphonium bromide (ETPPB)",
            "1530-32-1",
            "C20H20BrP",
            "371.25",
            "Ethylidenetriphenylphosphorane, Ph3P=CHCH3 (non-stabilised)",
            "=CHCH3 (ethylidenation); E/Z isomers possible",
          ],
          [
            "Ethyl triphenyl phosphonium iodide (ETPPI)",
            "4736-60-1",
            "C20H20IP",
            "418.25",
            "Ethylidenetriphenylphosphorane, Ph3P=CHCH3 (non-stabilised)",
            "=CHCH3, as ETPPB; iodide instead of bromide",
          ],
          [
            "Butyl triphenyl phosphonium chloride",
            "13371-17-0",
            "C22H24ClP",
            "354.86",
            "Butylidenetriphenylphosphorane, Ph3P=CHC3H7 (non-stabilised)",
            "=CHCH2CH2CH3 (butylidenation); E/Z isomers possible",
          ],
          [
            "Benzyl triphenyl phosphonium chloride (BTPPC)",
            "1100-88-5",
            "C25H22ClP",
            "388.87",
            "Benzylidenetriphenylphosphorane, Ph3P=CHC6H5 (semi-stabilised)",
            "=CHC6H5 (benzylidenation, stilbene-type alkenes); often E/Z mixtures",
          ],
          [
            "Methoxymethyl triphenyl phosphonium chloride (MMPPC)",
            "4009-98-7",
            "C20H20ClOP",
            "342.80",
            "Methoxymethylenetriphenylphosphorane, Ph3P=CHOCH3",
            "=CHOCH3 enol ether, hydrolysed to an aldehyde one carbon longer (homologation)",
          ],
        ],
      },
    },
    {
      heading: "Methylenation, ethylidenation or homologation: how do you choose?",
      paragraphs: [
        "Choose the salt by the bond you want to make and whether alkene geometry matters. Use this short decision guide alongside the table above.",
      ],
      list: [
        "Choose MTPPB when the target has a terminal alkene or an exocyclic methylene group. The =CH2 group cannot form E and Z isomers, so there is no geometry to control.",
        "Choose ETPPB or ETPPI when the target needs an ethylidene group. Non-stabilised ylides such as Ph3P=CHCH3 usually give mainly the Z-alkene with aldehydes, and lithium salts can lower that selectivity (Maryanoff and Reitz, 1989; Byrne and Gilheany, 2013).",
        "Choose butyl triphenyl phosphonium chloride for a butylidene group. Like the ethyl salt, it forms a non-stabilised ylide, so E/Z ratio is set by the substrate and conditions.",
        "Choose BTPPC for benzylidene groups, as in stilbene-type products. Its ylide is semi-stabilised by the phenyl ring, and mixtures of E and Z alkenes are common.",
        "Choose the methoxymethyl salt when the target is an aldehyde with one more carbon. The ylide gives a methyl enol ether, and acid hydrolysis of the enol ether gives the homologated aldehyde (Levine, Journal of the American Chemical Society, 1958).",
      ],
    },
    {
      heading: "What should you specify when you buy a Wittig reagent?",
      paragraphs: [
        "Specify assay with its method, moisture with its method, melting range, halide identity and the impurities your route cannot tolerate. The table below is general guidance for writing an enquiry, not a product specification. Set the actual limits from your own process trials and regulatory filings.",
        "Dryness deserves the most attention. Strong bases such as n-butyllithium and sodium hydride react with water before they react with the phosphonium salt. Water also protonates the ylide back to the salt and can hydrolyse it to triphenylphosphine oxide and a hydrocarbon. A wet salt therefore consumes extra base, lowers yield and adds the very by-product you will later need to remove.",
      ],
      table: {
        caption: "What to specify for a Wittig phosphonium salt, and why it matters",
        columns: ["Parameter", "Why it matters in Wittig use", "How to state it in your enquiry"],
        rows: [
          [
            "Assay",
            "Sets how much salt you charge per mole of carbonyl compound; low assay wastes base and adds impurities",
            "Minimum assay and the method you accept, such as titration of the halide or HPLC",
          ],
          [
            "Moisture or loss on drying",
            "Water destroys strong bases and the ylide, lowering yield and increasing triphenylphosphine oxide",
            "Maximum water by Karl Fischer titration, or loss on drying with the conditions stated",
          ],
          [
            "Melting range",
            "A quick identity and purity check; a low or broad range can signal moisture or impurities",
            "Ask for the range on the COA and compare it with earlier lots",
          ],
          [
            "Halide identity",
            "Bromide, iodide and chloride salts of the same cation can behave differently; the halide also ends up in your waste stream",
            "Name the exact salt and CAS number; do not accept a substitute halide without a trial",
          ],
          [
            "Residual triphenylphosphine and triphenylphosphine oxide",
            "Both are possible carry-overs from making the salt, and both add to the phosphorus residue you must purge",
            "State whether you need these reported, and the method you accept",
          ],
          [
            "Particle form and flow",
            "Free-flowing crystals charge cleanly into a dry reactor; lumps often mean moisture uptake",
            "State the physical form you need, such as crystalline powder, and any sieving requirement",
          ],
          [
            "Light sensitivity (iodide salts)",
            "ETPPI is light-sensitive, so packing affects quality on arrival",
            "Ask for light-resistant inner packing for iodide salts",
          ],
        ],
      },
    },
    {
      heading: "How should Wittig phosphonium salts be stored and handled?",
      paragraphs: [
        "Store Wittig phosphonium salts in tightly closed containers in a cool, dry place, ideally under nitrogen once opened. Supplier data sheets from Thermo Scientific, TCI and Sigma-Aldrich describe MTPPB, ETPPB and the methoxymethyl salt as hygroscopic. ETPPI is also light-sensitive. Check the SDS for butyl triphenyl phosphonium chloride and BTPPC, as storage advice varies by grade.",
        "The hazard picture differs from salt to salt. PubChem summarises the classifications that companies have notified to the ECHA C&L Inventory (viewed December 2026). The table shows the most frequently notified hazard statements, with the share of notifying reports in brackets. These are company notifications, so they vary with impurities and grade. The SDS supplied with each lot governs handling, first aid and transport.",
        "Handle all six salts as toxic dusts: use local exhaust ventilation or a closed charging system, gloves and eye protection. Several notifications include aquatic hazard statements, so collect spills and wash water rather than sending them to drain.",
      ],
      table: {
        caption: "Hazard statements most often notified to the ECHA C&L Inventory, as aggregated by PubChem (December 2026)",
        columns: ["Salt", "Reports", "Most-notified hazard statements (share of reports)"],
        rows: [
          ["MTPPB (1779-49-3)", "78", "H302 harmful if swallowed (56.4%); H312 harmful in contact with skin (55.1%); H332 harmful if inhaled (53.8%); H300 fatal if swallowed (21.8%)"],
          ["ETPPB (1530-32-1)", "577", "H312 (58.8%); H302 (52.3%); H315 skin irritation (50.1%); H411 toxic to aquatic life (47%); H301 toxic if swallowed (46.4%); H373 organ damage, repeated exposure (29.5%)"],
          ["ETPPI (4736-60-1)", "381", "H301 toxic if swallowed (71.9%); H319 eye irritation (58.3%); H315 (57%); H335 respiratory irritation (54.1%); H300 fatal if swallowed (26.8%)"],
          ["Butyl triphenyl phosphonium chloride (13371-17-0)", "370", "H315 (98.9%); H319 (98.9%); H335 (98.6%); H302 (48.4%); H301 (40%); H311 toxic in contact with skin (39.2%); H331 toxic if inhaled (39.2%)"],
          ["BTPPC (1100-88-5)", "280", "H300 fatal if swallowed (77.5%); H330 fatal if inhaled (48.2%); H318 serious eye damage (44.6%); H372 organ damage, repeated exposure (42.1%); H410 very toxic to aquatic life (26.8%)"],
          ["MMPPC (4009-98-7)", "50", "H302 (100%); H315 (100%); H319 (100%); H335 (88%)"],
        ],
      },
    },
    {
      heading: "What does triphenylphosphine oxide mean for scale-up?",
      paragraphs: [
        "Triphenylphosphine oxide (TPPO, CAS 791-28-6, 278.3 g/mol on PubChem) is formed in a 1:1 molar ratio with the alkene in every Wittig reaction. For a small product molecule, the TPPO formed can weigh more than the product itself. TPPO is a polar crystalline solid that can be hard to separate from products, so removing it is a known scale-up problem.",
        "Chromatography is rarely practical at plant scale, so process chemists have published precipitation routes. Batesky, Goldfogel and Weix (Journal of Organic Chemistry, 2017) removed TPPO by precipitating it with zinc chloride in polar solvents. Hergueta (Organic Process Research & Development, 2022) used calcium bromide. Tamboli and co-workers (ACS Omega, 2021) studied how solvent choice and temperature affect TPPO removal by crystallisation.",
        "For procurement, the practical points are simple. Budget for TPPO in waste handling and solvent recovery, and ask your supplier for low residual triphenylphosphine and TPPO in the salt so you do not start with extra phosphorus residue. Where TPPO removal is the bottleneck, chemists sometimes compare a Horner–Wadsworth–Emmons route, whose phosphate by-product is water-soluble (Maryanoff and Reitz, 1989).",
        "ETPPB, ETPPI and BTPPC are also bought as epoxy and fluoroelastomer curing accelerators; that use needs a different specification and is not covered here. For the use of phosphonium salts as phase transfer catalysts, see our phase transfer catalyst selection guide.",
      ],
    },
    {
      heading: "Buying Wittig reagents from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics is a supplier and exporter of aromatic and specialty chemicals in Ahmedabad, India, operating since 2005 and exporting to 5+ countries. Its catalogue lists Methyl Triphenyl Phosphonium Bromide (CAS 1779-49-3, typically 99%+), Ethyl Triphenyl Phosphonium Bromide (CAS 1530-32-1, typically 99%+) and Ethyl Triphenyl Phosphonium Iodide (CAS 4736-60-1, typically 99%+). It also lists Methoxymethyl Triphenyl Phosphonium Chloride (CAS 4009-98-7, typically 98%+).",
        "Butyl Triphenyl Phosphonium Chloride (CAS 13371-17-0) and Benzyl Triphenyl Phosphonium Chloride (CAS 1100-88-5) are also listed, with the grade confirmed against each enquiry. All six are supplied as crystalline powders. Custom manufacturing to your specification, custom packaging and private labelling are available.",
        "Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms, with the COA, SDS, certificate of origin and shipping documents. Sample terms are confirmed for each enquiry. To get a useful quotation in one round, send the following:",
      ],
      list: [
        "The exact salt and CAS number, and the group you are installing",
        "Minimum assay and method, and the maximum moisture by Karl Fischer titration or loss on drying",
        "Any limits on residual triphenylphosphine, triphenylphosphine oxide or residual solvents your route or filing needs",
        "Packing needs, such as moisture-barrier liners, nitrogen blanketing or light-resistant packs for iodide salts",
        "Quantity per shipment, whether it is a trial lot or regular supply, the destination port and preferred Incoterm",
        "Request a quote, COA or sample at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: [
    "methyl-triphenyl-phosphonium-bromide",
    "ethyl-triphenyl-phosphonium-bromide",
    "methoxymethyl-triphenyl-phosphonium-chloride",
    "ethyl-triphenyl-phosphonium-iodide",
    "benzyl-triphenyl-phosphonium-chloride",
    "butyl-triphenyl-phosphonium-chloride",
  ],
  relatedGuides: ["phase-transfer-catalysts-selection-guide", "chemical-quotation-checklist", "ship-dangerous-goods-from-india"],
  relatedIndustries: ["pharmaceutical", "chemical-synthesis"],
  relatedCategories: ["phase-transfer-catalysts"],
  sources: [
    { label: "PubChem: methyltriphenylphosphonium bromide (CID 74505), incl. ECHA C&L notification summary", href: "https://pubchem.ncbi.nlm.nih.gov/compound/74505" },
    { label: "PubChem: ethyltriphenylphosphonium bromide (CID 73727)", href: "https://pubchem.ncbi.nlm.nih.gov/compound/73727" },
    { label: "PubChem: ethyltriphenylphosphonium iodide (CID 78474)", href: "https://pubchem.ncbi.nlm.nih.gov/compound/78474" },
    { label: "PubChem: butyltriphenylphosphonium chloride (CID 166797)", href: "https://pubchem.ncbi.nlm.nih.gov/compound/166797" },
    { label: "PubChem: benzyltriphenylphosphonium chloride (CID 70671)", href: "https://pubchem.ncbi.nlm.nih.gov/compound/70671" },
    { label: "PubChem: (methoxymethyl)triphenylphosphonium chloride (CID 2723798; hazard data on CID 2723799)", href: "https://pubchem.ncbi.nlm.nih.gov/compound/2723798" },
    { label: "ECHA C&L Inventory", href: "https://echa.europa.eu/information-on-chemicals/cl-inventory-database" },
    { label: "Maryanoff and Reitz, Chemical Reviews (1989): The Wittig olefination reaction and modifications involving phosphoryl-stabilized carbanions", href: "https://doi.org/10.1021/cr00094a007" },
    { label: "Byrne and Gilheany, Chemical Society Reviews (2013): The modern interpretation of the Wittig reaction mechanism", href: "https://doi.org/10.1039/c3cs60105f" },
    { label: "Levine, Journal of the American Chemical Society (1958): A new aldehyde synthesis", href: "https://doi.org/10.1021/ja01555a068" },
    { label: "Batesky, Goldfogel and Weix, Journal of Organic Chemistry (2017): Removal of triphenylphosphine oxide by precipitation with zinc chloride in polar solvents", href: "https://doi.org/10.1021/acs.joc.7b00459" },
    { label: "Hergueta, Organic Process Research & Development (2022): Easy removal of triphenylphosphine oxide from reaction mixtures by precipitation with CaBr2", href: "https://doi.org/10.1021/acs.oprd.2c00104" },
    { label: "Tamboli et al., ACS Omega (2021): Triphenylphosphine oxide removal from reactions: the role of solvent and temperature", href: "https://doi.org/10.1021/acsomega.1c01996" },
  ],
  faqs: [
    {
      question: "Is MTPPB the Wittig reagent itself?",
      answer:
        "Not strictly. MTPPB (methyl triphenyl phosphonium bromide, CAS 1779-49-3) is the stable precursor salt. The Wittig reagent is the ylide, methylenetriphenylphosphorane, which is formed from MTPPB with a strong base just before the carbonyl compound is added. In trade, the salt is usually called the Wittig reagent.",
    },
    {
      question: "What is the difference between ETPPB and ETPPI in a Wittig reaction?",
      answer:
        "ETPPB and ETPPI contain the same ethyltriphenylphosphonium cation, so they form the same ylide and install the same =CHCH3 group. They differ in the anion: ETPPB is the bromide (371.25 g/mol) and ETPPI the iodide (418.25 g/mol). ETPPI is light-sensitive. Use the salt your route was developed with, because the halide can affect selectivity.",
    },
    {
      question: "How does the methoxymethyl salt differ from MTPPB?",
      answer:
        "Both add one carbon to a carbonyl compound, but the products differ. MTPPB replaces C=O with a terminal C=CH2. Methoxymethyl triphenyl phosphonium chloride gives a methyl enol ether, which acid hydrolysis converts to an aldehyde one carbon longer. Choose the methoxymethyl salt when you need a homologated aldehyde rather than an alkene.",
    },
    {
      question: "Why does moisture matter so much in a Wittig salt?",
      answer:
        "Wittig ylides are formed with strong bases such as n-butyllithium or sodium hydride, which react with water first. Water also protonates or hydrolyses the ylide. A wet phosphonium salt therefore uses extra base, lowers yield and increases triphenylphosphine oxide. Ask for a moisture limit by Karl Fischer titration and keep opened packs sealed.",
    },
    {
      question: "What documents come with an export shipment of Wittig salts from India?",
      answer:
        "An export shipment from Sheetal Aromatics comes with a certificate of analysis (COA), a safety data sheet (SDS), a certificate of origin and the shipping documents for the agreed Incoterm. Ask for a recent batch COA with the quotation, so you can compare assay, moisture and melting range with your own specification before ordering.",
    },
  ],
}

export default guide
