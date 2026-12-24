import type { Guide } from "@/lib/content/guides"

const guide: Guide = {
  slug: "ship-dangerous-goods-from-india",
  /** H1. Contains the primary keyword. */
  title: "How to ship dangerous goods from India by sea: IMDG classes, UN numbers, documents and the 2027 changes",
  /** Title tag, max 60 characters, primary keyword near the start. */
  seoTitle: "Ship Dangerous Goods from India: IMDG Guide for 2027",
  /** The main query answered directly in 40–60 words. */
  quickAnswer: {
    question: "How do you ship dangerous goods from India by sea?",
    answer:
      "To ship dangerous goods from India by sea, first confirm the UN number, class and packing group from Section 14 of the SDS. Pack the goods in UN-certified packaging with the right marks and labels. Then get the shipping line's dangerous-goods acceptance and file the dangerous goods declaration and container packing certificate under the IMDG Code.",
  },
  /** Meta description, 140–155 characters. */
  description:
    "How to ship dangerous goods from India by sea: IMDG classes, UN numbers, UN packaging, the DG declaration and what IMDG Code 43-26 changes in 2027.",
  datePublished: "2026-12-09",
  dateModified: "2026-12-09",
  author: "vidhan-shah",
  readingMinutes: 12,
  audience:
    "Importers, distributors and procurement managers outside India who buy hazardous chemicals from Indian suppliers, and the freight forwarders who book them.",
  sections: [
    {
      heading: "Key takeaways",
      paragraphs: [],
      list: [
        "Every dangerous-goods sea shipment from India follows the IMDG Code. The UN number, class and packing group on the SDS decide the packaging, labels, documents and stowage.",
        "IMDG Code Amendment 42-24 has been mandatory since 1 January 2026. Amendment 43-26 may be used voluntarily from 1 January 2027 and becomes mandatory on 1 January 2028.",
        "Supplier safety data sheets sometimes disagree. Selenium powder, for example, appears under different UN numbers in different sources, so confirm the classification before you book.",
        "The shipper signs a dangerous goods declaration, and the packer signs a container packing certificate. Both must match the marks and labels on the packages exactly.",
        "Under CFR or CIF the supplier books the vessel and obtains the line's dangerous-goods acceptance, which keeps a first shipment simpler for the buyer.",
      ],
    },
    {
      heading: "What counts as dangerous goods when you ship chemicals from India?",
      paragraphs: [
        "Dangerous goods are substances that the UN transport system classifies as a risk in transport, in one of nine hazard classes. When you ship dangerous goods from India by sea, the International Maritime Dangerous Goods (IMDG) Code applies. The IMDG Code is mandatory under the SOLAS Convention and is published by the International Maritime Organization (IMO).",
        "A chemical's hazard class tells the shipping line how the cargo behaves in an accident. The packing group then grades the danger within most classes: packing group I is high danger, II is medium and III is low. Many chemicals are not dangerous goods at all, but this must be confirmed for each product, not assumed.",
        "If you already know which products you need, you can request a quote, COA or sample at sheetalaromatics.com/request-a-quote. Mention the transport classification you expect, so any difference is resolved before the quotation.",
      ],
      table: {
        caption: "The nine dangerous-goods classes under the IMDG Code, with catalogue examples from this guide",
        columns: ["Class", "What it covers", "Example from this guide"],
        rows: [
          ["1", "Explosives", "None"],
          ["2", "Gases: flammable (2.1), non-flammable, non-toxic (2.2) and toxic (2.3)", "None"],
          ["3", "Flammable liquids", "None"],
          ["4", "Flammable solids (4.1), spontaneously combustible substances (4.2), substances that give off flammable gas in contact with water (4.3)", "Sodium Metal, Class 4.3"],
          ["5", "Oxidising substances (5.1) and organic peroxides (5.2)", "None"],
          ["6", "Toxic substances (6.1) and infectious substances (6.2)", "Selenium Metal Powder, Class 6.1"],
          ["7", "Radioactive material", "None"],
          ["8", "Corrosive substances", "Iodine, Class 8 with a 6.1 subsidiary hazard"],
          ["9", "Miscellaneous dangerous substances and articles", "None"],
        ],
      },
    },
    {
      heading: "How do you find a chemical's UN number, class and packing group?",
      paragraphs: [
        "Section 14 of the safety data sheet (SDS) gives the UN number, proper shipping name, class and packing group for each transport mode. Check that section first, then confirm it against the IMDG Dangerous Goods List, because SDSs from different suppliers do not always agree.",
        "The table below shows five products from the Sheetal Aromatics catalogue. This comparison shows why a classification check matters. Three are dangerous goods, and sources give different UN entries for two of them. The other two are usually shipped as non-dangerous cargo by sea, with one caveat for TBAB.",
      ],
      table: {
        caption: "Sea-transport classification of five catalogue chemicals, from published sources checked in December 2026",
        columns: ["Product (CAS)", "UN number and proper shipping name", "Class and packing group", "What to watch"],
        rows: [
          [
            "Sodium Metal (7440-23-5)",
            "UN 1428, SODIUM",
            "Class 4.3, PG I",
            "No limited-quantity allowance (BAM IMDG database). Airtight packing is required, because sodium releases flammable hydrogen in contact with water",
          ],
          [
            "Iodine (7553-56-2)",
            "UN 3495, IODINE",
            "Class 8, subsidiary 6.1, PG III",
            "UN 3495 per the ILO chemical safety card and NOAA CAMEO. Some older SDSs still list UN 1759, corrosive solid, n.o.s.",
          ],
          [
            "Selenium Metal Powder (7782-49-2)",
            "UN 3283, SELENIUM COMPOUND, SOLID, N.O.S. (ILO and NOAA CAMEO)",
            "Class 6.1, PG III",
            "Sources disagree. NIOSH lists the older US DOT ID 2658, and some suppliers' SDSs use other entries. Confirm against the current IMDG list before booking",
          ],
          [
            "Benzyl Alcohol (100-51-6)",
            "No UN number listed in PubChem or on the ILO chemical safety card",
            "Usually shipped as non-dangerous by sea",
            "Section 14 of the SDS treats sea and air separately. Check the air entry before sending samples by air",
          ],
          [
            "Tetrabutyl Ammonium Bromide, TBAB (1643-19-2)",
            "No UN number listed in PubChem",
            "Usually shipped as non-dangerous cargo",
            "In ECHA notifications summarised by PubChem, 23.7% classify TBAB as H411, toxic to aquatic life. If a supplier's SDS treats TBAB as a marine pollutant, it ships as UN 3077, Class 9. Check Section 14 of the SDS for your batch",
          ],
        ],
      },
    },
    {
      heading: "What changes with IMDG Code 43-26 in 2027?",
      paragraphs: [
        "IMDG Code 43-26 (Amendment 43-26) updates the rules for batteries, vehicles, explosives, radioactive material and chemicals. Shippers may apply IMDG Code 43-26 voluntarily from 1 January 2027, and it becomes mandatory on 1 January 2028. Amendment 42-24, mandatory since 1 January 2026, remains usable throughout 2027. The IMO's Maritime Safety Committee adopted 43-26 at its 111th session (MSC 111) in May 2026.",
        "DNV (May 2026), Hazcheck and DGAssistant (November 2026) summarise the headline changes. They include new battery and vehicle entries, a safety assessment for vehicles shipped as cargo and a new Class 7 segregation table. The changes also include revised entries and subsidiary hazards for several chemicals.",
        "For a chemical buyer, the practical point is consistency. During 2027 a shipment may be prepared under 42-24 or 43-26. Ask your supplier and forwarder which edition they apply. Then check that the SDS, the package labels and the dangerous goods declaration all use the same entry. If any of your products sit near a changed entry, confirm the classification again before the first 2027 booking.",
      ],
      table: {
        caption: "IMDG Code amendment timeline relevant to chemical shipments in 2026–2028",
        columns: ["Amendment", "Adopted", "Voluntary from", "Mandatory from"],
        rows: [
          ["42-24", "MSC 108, 2024 (resolution MSC.556(108))", "1 January 2025", "1 January 2026"],
          ["43-26", "MSC 111, May 2026", "1 January 2027", "1 January 2028"],
        ],
      },
    },
    {
      heading: "Which Indian rules apply when you ship dangerous goods from India?",
      paragraphs: [
        "When you ship dangerous goods from India, the Merchant Shipping (Carriage of Dangerous Goods) Rules, 2026 apply the IMDG Code. They sit under the Merchant Shipping Act, 2025. The Directorate General of Shipping is now the Directorate General of Maritime Administration (DGMA). DGMA lists the Carriage of Dangerous Goods Rules with an issue date of 7 September 2026.",
        "Under the Carriage of Dangerous Goods Rules, 2026, the shipper of packaged dangerous goods provides an IMDG dangerous goods declaration and a container packing certificate. Dangerous-goods packagings must be tested at an IMDG packaging test centre approved by DGMA. DGMA publishes the current list of approved test centres on its cargo safety page.",
        "For an overseas buyer, two checks follow from these rules. Ask for the UN packaging test certificate behind the mark on your drums or boxes. Also make sure your supplier's forwarder handles each port's procedures for hazardous cargo export. Treat this section as orientation, not legal advice, and confirm the current rules with your forwarder.",
      ],
    },
    {
      heading: "What documents does a dangerous-goods sea shipment from India need?",
      paragraphs: [
        "A dangerous-goods shipment from India needs the dangerous goods declaration, the container packing certificate, the SDS and a UN packaging test certificate. It also needs the commercial invoice, packing list, COA, certificate of origin and bill of lading. The dangerous goods declaration and container packing certificate can be combined on one IMO Multimodal Dangerous Goods Form.",
        "Marks and labels fail inspection far more often than paperwork. The World Shipping Council published 2025 inspection results from seven governments in September 2026. Inspectors found safety deficiencies in 10.36% of 93,079 cargo units. Placarding and marking caused 46.72% of the deficiencies, and documentation caused 6.75%.",
      ],
      table: {
        caption: "Document checklist for a dangerous-goods sea shipment of chemicals from India",
        columns: ["Document", "Who issues it", "What it must show"],
        rows: [
          [
            "Dangerous goods declaration (IMDG 5.4.1)",
            "The shipper",
            "UN number, proper shipping name, class, any subsidiary hazard, packing group, quantity, marine-pollutant status, and a signed statement that the goods are properly packed, marked and labelled",
          ],
          [
            "Container packing certificate (IMDG 5.4.2)",
            "The person who packed the container",
            "That the container was clean, dry and fit, segregation was observed, the cargo was secured and the container is placarded",
          ],
          [
            "Safety data sheet (SDS)",
            "Supplier or manufacturer",
            "Hazards, handling, emergency measures and the transport classification in Section 14",
          ],
          [
            "UN packaging test certificate",
            "An approved IMDG packaging test centre",
            "That the packaging design passed the UN tests for the packing group shown on its mark",
          ],
          [
            "Commercial invoice and packing list",
            "Exporter",
            "Value, HS code, package count, weights and marks, consistent with the dangerous goods declaration",
          ],
          [
            "Certificate of analysis and certificate of origin",
            "Supplier; an authorised agency in India for the origin certificate",
            "Batch quality against your specification, and Indian origin for customs and any tariff preference",
          ],
          [
            "Bill of lading",
            "Shipping line or its agent",
            "The carrier's receipt and the contract of carriage, with the dangerous-goods description",
          ],
        ],
      },
    },
    {
      heading: "How must dangerous goods be packed, marked and labelled?",
      paragraphs: [
        "Dangerous goods must travel in UN-certified packaging whose design passed the UN performance tests. The UN mark on the packaging shows the packing groups it is approved for. X covers packing groups I, II and III, Y covers II and III, and Z covers packing group III only.",
        "Each package carries the UN number, the proper shipping name and the class labels, plus the marine-pollutant mark where it applies. The container carries placards for each class inside it. The IMDG Code also sets segregation rules, so incompatible classes are not packed or stowed together.",
        "Some products need more than a standard drum. Sodium Metal (UN 1428) must travel in airtight packagings under IMDG packing instruction P403, and large packagings and bulk are not permitted. Small amounts of some chemicals can move as limited or excepted quantities with lighter rules, but sodium has no such allowance.",
      ],
    },
    {
      heading: "What are the steps from classification to sailing?",
      paragraphs: [
        "A dangerous-goods sea shipment from India runs in seven steps, from classification to sailing. The worked example below uses Sodium Metal on CFR terms to a Gulf port, but the same sequence applies to any classified chemical.",
      ],
      list: [
        "Classify: confirm UN 1428, Class 4.3, packing group I from the SDS and the IMDG Dangerous Goods List.",
        "Quote: the supplier prices UN-certified airtight packing, dangerous-goods freight and any port charges for hazardous cargo.",
        "Book: the supplier's forwarder requests the shipping line's dangerous-goods acceptance before the container is released.",
        "Pack: the goods are packed, marked and labelled, then loaded, secured and segregated in the container, which is placarded.",
        "Document: the shipper signs the dangerous goods declaration and the packer signs the container packing certificate.",
        "Clear: the container is gated in at the Indian port and export customs clearance is completed.",
        "Sail and send: after loading, you receive the bill of lading, COA, SDS, certificate of origin and dangerous-goods documents for import clearance.",
      ],
    },
    {
      heading: "Which Incoterm suits a dangerous-goods shipment from India?",
      paragraphs: [
        "For a first dangerous-goods shipment from India, CFR or CIF is usually the simpler choice for the buyer. Under these Incoterms 2020 rules the supplier books the sea freight, so the supplier also obtains the shipping line's dangerous-goods acceptance. Under FOB, your own forwarder books the vessel and must collect the classification, packaging and declaration details from the supplier first.",
        "EXW is rarely practical for dangerous goods. Under EXW the buyer must handle Indian export clearance and the dangerous-goods documents for goods it did not pack. Under FOB, CFR and CIF, risk passes to the buyer when the goods are on board the vessel in India.",
        "Incoterms 2020 recommends FCA, CPT or CIP for containerised cargo handed over at a terminal. Many Indian chemical suppliers, Sheetal Aromatics included, still quote FOB, CFR or CIF, so agree the term and named place in the quotation.",
      ],
      table: {
        caption: "Incoterms 2020 for a dangerous-goods sea shipment from an Indian port: who handles the dangerous-goods steps",
        columns: ["Incoterm", "Books the vessel and gets DG acceptance", "Usually signs the dangerous goods declaration", "Practical note"],
        rows: [
          ["EXW (Ex Works)", "Buyer's forwarder", "The buyer's forwarder, relying on the supplier's information", "Rarely workable for dangerous goods from overseas"],
          ["FOB (Free on Board)", "Buyer's forwarder", "The supplier, as shipper of the packed goods", "Agree early who sends the DG details to the line"],
          ["CFR (Cost and Freight)", "Supplier", "The supplier", "Buyer arranges marine insurance"],
          ["CIF (Cost, Insurance and Freight)", "Supplier", "The supplier", "Supplier also buys minimum marine insurance"],
        ],
      },
    },
    {
      heading: "Buying dangerous-goods chemicals from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics is a supplier and exporter of aromatic and specialty chemicals in Ahmedabad, India, operating since 2005. The firm is mainly a trader: it sources the catalogue rather than manufacturing it. Its registrations are GST No. 24ABEFS0254K1Z9 and IEC No. 0805014608, and it exports to 5+ countries.",
        "Three products in this guide travel as dangerous goods. They are Sodium Metal (CAS 7440-23-5, UN 1428), Iodine (CAS 7553-56-2, resublimed crystals, 99.5%) and Selenium Metal Powder (CAS 7782-49-2, 99.9% powder). Products such as Benzyl Alcohol (CAS 100-51-6) and Tetrabutyl Ammonium Bromide (CAS 1643-19-2) are usually shipped as non-dangerous cargo by sea. The transport classification is confirmed from the SDS for every order.",
        "Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms. Each shipment carries the COA, SDS, certificate of origin and shipping documents. Custom packaging and private labelling are available, and sample terms are confirmed for each enquiry. For water-reactive Sodium Metal, handling, packing and transport arrangements are confirmed for every order before dispatch.",
        "To get a firm quotation for a dangerous-goods chemical in one round, send the following in your enquiry:",
      ],
      list: [
        "Product name and CAS number, with your grade and specification",
        "Quantity per shipment and pack size, and whether you need a sample or a trial lot first",
        "Destination port, preferred Incoterm, and whether your forwarder or the supplier books the vessel",
        "Your country's packaging, label-language or marking requirements",
        "The intended end use and the end user's company name",
        "Request a quote, COA or sample at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: ["sodium-metal", "iodine", "selenium-metal-powder", "benzyl-alcohol", "tetrabutyl-ammonium-bromide"],
  relatedIndustries: ["chemical-synthesis", "industrial"],
  relatedGuides: ["importing-chemicals-from-india", "chemical-quotation-checklist", "selenium-metal-powder-supplier-india"],
  relatedCategories: ["metals"],
  sources: [
    { label: "International Maritime Organization: Dangerous goods and the IMDG Code", href: "https://www.imo.org/en/OurWork/Safety/Pages/DangerousGoods-default.aspx" },
    { label: "IMO: Maritime Safety Committee, 111th session (MSC 111), meeting summary, May 2026", href: "https://www.imo.org/en/mediacentre/meetingsummaries/pages/temporary-msc-111.aspx" },
    { label: "IMO: Shipping rules in force from 1 January 2026, including IMDG Code Amendment 42-24", href: "https://www.imo.org/en/mediacentre/pressbriefings/pages/raft-of-shipping-rules-in-force-from-1-january-2026.aspx" },
    { label: "DNV: IMO MSC 111 outcomes, including IMDG Code Amendment 43-26 (May 2026)", href: "https://www.dnv.com/news/2026/imo-mcs-111-new-mass-code-adopted/" },
    { label: "Hazcheck: IMDG Code Amendment 43-26", href: "https://hazcheck.com/imdg-code-amendment-43-26/" },
    { label: "BAM dangerous goods database: UN 1428 Sodium, IMDG Code entry", href: "https://www.dgg.bam.de/dgginfo/detailinfo/imdg/cgcmktycyokt?lang=en" },
    { label: "ILO International Chemical Safety Card 0167: Iodine", href: "https://chemicalsafety.ilo.org/dyn/icsc/showcard.display?p_card_id=0167&p_version=2&p_lang=en" },
    { label: "ILO International Chemical Safety Card 0072: Selenium", href: "https://chemicalsafety.ilo.org/dyn/icsc/showcard.display?p_card_id=0072&p_version=2&p_lang=en" },
    { label: "NOAA CAMEO Chemicals: UN 3283, selenium compound, solid, n.o.s.", href: "https://cameochemicals.noaa.gov/unna/3283" },
    { label: "PubChem: tetrabutylammonium bromide (CID 74236), GHS classification from ECHA C&L notifications", href: "https://pubchem.ncbi.nlm.nih.gov/compound/74236" },
    { label: "PubChem: benzyl alcohol (CID 244), safety and transport information", href: "https://pubchem.ncbi.nlm.nih.gov/compound/244" },
    { label: "Directorate General of Maritime Administration, India: Merchant Shipping Act, 2025 and rules", href: "https://dgma.gov.in/mercantile-marine-law/the-merchant-shipping-act-2025" },
    { label: "Directorate General of Maritime Administration, India: Cargo safety, approved IMDG packaging test centres", href: "https://dgma.gov.in/nautical-wing/nw-cargo-safety" },
    { label: "UK Maritime and Coastguard Agency: Container packing certificates on dangerous goods notes", href: "https://www.gov.uk/guidance/mca-guidance-for-container-packing-certificated-on-dangerous-goods-notes" },
    { label: "DGAssistant: What is new in IMDG Code Amendment 43-26 (November 2026)", href: "https://www.dgassistant.com/en-us/blog/what-is-new-in-imdg-amendment-43-26" },
    { label: "Safety4Sea: World Shipping Council report on 2025 container inspection results (September 2026)", href: "https://safety4sea.com/wsc-over-9600-cargo-units-found-with-safety-deficiencies-during-inspections/" },
    { label: "International Chamber of Commerce: Incoterms 2020", href: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/" },
  ],
  faqs: [
    {
      question: "How do you find the UN number for chemicals you are importing?",
      answer:
        "Check Section 14 of the chemical's safety data sheet, which gives the UN number, proper shipping name, class and packing group. Then confirm the UN number against the IMDG Dangerous Goods List, because SDSs from different suppliers can disagree, as they do for selenium powder. Agree the entry with your supplier before booking.",
    },
    {
      question: "Is IMDG Code Amendment 43-26 mandatory in 2027?",
      answer:
        "No. IMDG Code Amendment 43-26 may be applied voluntarily from 1 January 2027 and becomes mandatory on 1 January 2028. During 2027, shipments may still be prepared under Amendment 42-24. Ask your supplier and forwarder which edition they use, and keep the SDS, labels and declaration consistent.",
    },
    {
      question: "Who signs the dangerous goods declaration for a shipment from India?",
      answer:
        "The shipper signs the dangerous goods declaration under IMDG Code 5.4.1. For FOB, CFR and CIF shipments this is usually the Indian supplier, because it packed and marked the goods. The person who packs the container signs the separate container packing certificate under IMDG 5.4.2.",
    },
    {
      question: "Can dangerous-goods chemical samples be sent by courier from India?",
      answer:
        "Only if the courier accepts dangerous goods of that class, and many do not. Samples of hazardous chemicals are dangerous goods too. Air shipments follow the IATA Dangerous Goods Regulations, which differ from the IMDG Code. Check the air entry in Section 14 of the SDS before booking a sample.",
    },
    {
      question: "Is selenium metal powder a dangerous good for shipping?",
      answer:
        "Yes. Published sources classify selenium powder as toxic, Class 6.1, packing group III. The ILO chemical safety card and NOAA CAMEO give UN 3283, selenium compound, solid, n.o.s., but some SDSs use other entries. Confirm the entry against the current IMDG Dangerous Goods List before booking.",
    },
    {
      question: "Does a chemical that is not dangerous for transport still need an SDS?",
      answer:
        "Yes. Not dangerous for transport only means the chemical is outside the UN transport classes. Tetrabutyl ammonium bromide, for example, is usually shipped as non-dangerous cargo, but ECHA notifications list skin, eye and aquatic hazards for it. Importers and shipping lines generally ask for the SDS for every chemical.",
    },
  ],
}

export default guide
