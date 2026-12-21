import type { Guide } from "@/lib/content/guides"

const guide: Guide = {
  slug: "herbal-powder-specification",
  title: "How to write a herbal powder specification: mesh, moisture, ash, markers and contaminants",
  seoTitle: "Herbal Powder Specification Template for Bulk Buyers",
  quickAnswer: {
    question: "What should a herbal powder specification include?",
    answer:
      "A herbal powder specification should state the botanical name and plant part, an identity test, particle size in microns, moisture or loss on drying, total and acid-insoluble ash, foreign matter, any marker compound, and limits for heavy metals, microbes, pesticides and aflatoxins. Take each limit from the destination market and product category, and name the test method.",
  },
  description:
    "A herbal powder specification template for importers: identity, mesh vs microns, moisture, ash, markers and contaminant limits, with a turmeric example.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  author: "vidhan-shah",
  readingMinutes: 11,
  audience:
    "Overseas importers, supplement brands, and food and personal-care manufacturers writing a purchase specification for bulk Indian herbal powders.",
  sections: [
    {
      heading: "Key takeaways",
      paragraphs: [],
      list: [
        "A herbal powder has no CAS number, so the specification must carry its identity: botanical name, plant part and an identity test such as microscopy or a TLC/HPTLC fingerprint.",
        "State particle size in micrometres (µm) as well as mesh. Mesh numbers differ between sieve standards, while a 180 µm aperture means the same thing everywhere.",
        "Moisture, total ash, acid-insoluble ash and foreign matter show how clean and dry the material is. Marker content applies only where a recognised marker exists, such as curcuminoids in turmeric.",
        "Contaminant limits for heavy metals, microbes, pesticides and aflatoxins come from the destination market and the finished-product category, not from the supplier.",
        "Name the test method and basis for every parameter, and ask how the lot was treated for microbial load before you approve it.",
      ],
    },
    {
      heading: "What is a herbal powder specification, and why does a botanical need one?",
      paragraphs: [
        "A herbal powder specification is the document that defines what you are buying: the plant, the part, the particle size and the test limits each lot must meet. A chemical can be pinned down by its CAS number and assay. A botanical powder cannot, so without a written specification two suppliers can quote \"moringa powder\" for very different materials.",
        "The specification also decides how the lot is judged. A certificate of analysis (COA) only proves conformity to the limits and methods you agreed. If the purchase order says only \"turmeric powder, good quality\", there is nothing to test against and nothing to reject.",
        "This guide gives a working herbal powder specification template for bulk orders from India. It uses Moringa, Turmeric, Triphala, Amla, Neem and Tulsi powders as the examples. All of them are treated here purely as traded raw materials.",
      ],
    },
    {
      heading: "What goes into a herbal powder specification? The annotated template",
      paragraphs: [
        "A complete herbal powder specification covers four groups: identity, physical properties, purity, and contaminants. The table lists each parameter, what it controls, how it is usually tested and who normally sets the limit. Test names follow the WHO manual Quality control methods for herbal materials (2011) and the pharmacopoeias named in the last column.",
        "Use it as a checklist when you draft your own botanical powder specification sheet, or when you compare a supplier's sheet against your needs. If you would like a supplier to fill in the right-hand side for a specific powder, send the table with your enquiry and ask for a lot COA against it.",
      ],
      table: {
        caption: "Herbal powder specification template: parameter, purpose, usual test and who sets the limit",
        columns: ["Parameter", "What it controls", "How it is usually tested", "Who sets the limit"],
        rows: [
          [
            "Botanical name and plant part",
            "That the powder is the right species and the right part (leaf, fruit, rhizome, root)",
            "Declared on the specification and COA; supported by the identity tests below",
            "Buyer, using the name in the pharmacopoeia or food law of the market",
          ],
          [
            "Macroscopy and microscopy",
            "Identity, and the presence of other plant parts or other plants",
            "Organoleptic check (colour, odour, taste) and microscopy of the powder for characteristic cells and tissues",
            "Pharmacopoeial monograph where one exists (for example the Ayurvedic Pharmacopoeia of India)",
          ],
          [
            "TLC or HPTLC fingerprint",
            "Identity and gross adulteration, by comparing a chromatographic pattern with a reference",
            "Thin-layer or high-performance thin-layer chromatography against a reference standard or reference sample",
            "Monograph method, or a method agreed between buyer and supplier",
          ],
          [
            "Particle size (mesh)",
            "Flow, filling, blending, tea-bag retention and texture",
            "Sieve analysis: percentage passing a stated sieve, expressed in micrometres",
            "Buyer, from the needs of the production line",
          ],
          [
            "Moisture or loss on drying",
            "Microbial growth, caking and shelf life; also the basis for other results",
            "Loss on drying at 100–105 °C, or water by azeotropic (toluene) distillation for materials rich in volatile oil",
            "Monograph, or the buyer's shelf-life requirement",
          ],
          [
            "Total ash",
            "Overall mineral residue: the plant's own minerals plus adhering sand and soil",
            "Ignition of a weighed sample until carbon-free",
            "Monograph, or buyer and supplier by agreement",
          ],
          [
            "Acid-insoluble ash",
            "Sand and siliceous earth, a direct sign of soil contamination",
            "Total ash boiled with dilute hydrochloric acid; the insoluble residue is weighed",
            "Monograph, or buyer and supplier by agreement",
          ],
          [
            "Foreign matter",
            "Other plant parts (stem, twig, seed), other organisms, and stones or dust",
            "Visual sorting of the raw herb before milling; in powders, mainly by microscopy",
            "Monograph, or the buyer for parts not named there",
          ],
          [
            "Marker content (where relevant)",
            "That the powder carries the expected level of a characteristic constituent",
            "HPLC, HPTLC or spectrophotometry, by the method named in the monograph or agreed in writing",
            "Monograph (for example USP Powdered Turmeric) or the buyer's label claim",
          ],
          [
            "Heavy metals (lead, cadmium, arsenic, mercury)",
            "Toxic elements taken up from soil, water or processing",
            "ICP-MS or atomic absorption spectroscopy, reported element by element",
            "Food or pharmacopoeial law of the destination market and product category",
          ],
          [
            "Microbial counts",
            "Total aerobic count, yeasts and moulds, and absence of named pathogens",
            "Plate counts and pathogen tests by a pharmacopoeial or ISO food method",
            "Destination market and product category; tighter for products eaten without cooking",
          ],
          [
            "Pesticide residues",
            "Residues of crop-protection chemicals used on the plant",
            "Multi-residue screen by GC-MS/MS and LC-MS/MS",
            "Destination market (for example EU maximum residue levels, or a pharmacopoeial chapter)",
          ],
          [
            "Aflatoxins (and ochratoxin A where relevant)",
            "Toxins from moulds that grow on poorly dried or poorly stored material",
            "HPLC or LC-MS/MS after immunoaffinity clean-up",
            "Destination market; relevant above all for rhizomes, roots and spices",
          ],
          [
            "Sterilisation or treatment status",
            "Whether and how microbial load was reduced, and whether that is allowed and must be labelled",
            "Supplier declaration for the lot; residue tests where a fumigant may have been used",
            "Destination market rules on irradiation, fumigants and labelling",
          ],
        ],
      },
    },
    {
      heading: "How do you specify identity when a botanical has no CAS number?",
      paragraphs: [
        "Identity is specified with three things: the accepted botanical name, the plant part, and at least one test that confirms them. Common names are not enough. \"Tulsi\" is published as both Ocimum tenuiflorum and Ocimum sanctum, and \"Amla\" as both Phyllanthus emblica and Emblica officinalis, so give the name your regulator or pharmacopoeia uses and accept its synonyms.",
        "The plant part matters as much as the species. Neem powder from leaf is a different material from neem seed products, and Moringa leaf powder is different from Moringa seed or pod. Write the part into the specification, together with any limit on other parts, such as stem in a leaf powder.",
        "For the test, microscopy is the workhorse for powders. The WHO manual notes that macroscopic examination works for whole or cut herbs, but microscopy is indispensable for powdered materials. A TLC or HPTLC fingerprint adds a chemical check. For a blend such as Triphala, ask for a fingerprint that shows all three fruits, and state the blend ratio you expect.",
        "Some markets add their own rule. In the United States, the dietary supplement good manufacturing practice rule (21 CFR 111.75) requires the manufacturer to run at least one appropriate identity test on each dietary ingredient. A supplement brand importing there therefore tests identity itself, and a supplier's COA supports that test rather than replacing it.",
      ],
    },
    {
      heading: "Mesh or microns: how should you state particle size?",
      paragraphs: [
        "State particle size as the percentage of powder that passes a sieve of a stated aperture in micrometres, and give the mesh number only as a label. \"Not less than ___ % passes 180 µm (80 mesh, ASTM E11)\" cannot be misread. \"80 mesh\" on its own can be, because mesh numbers are counts of openings per inch and the series differ slightly between standards.",
        "The WHO manual names sieves directly by their aperture in micrometres, following ISO 565. It also defines fineness classes for herbal powders: a \"fine (180)\" powder passes entirely through a No. 180 sieve, and a \"very fine (125)\" powder through a No. 125 sieve. The table converts the mesh numbers buyers most often quote into those apertures.",
        "Choose the size from your production line, not from habit. Capsule filling and smooth cosmetic pastes usually call for finer powder. Tea-bag filling needs a size that the filter paper will hold back. Very fine milling generates heat, which can drive off volatile oil from aromatic powders such as Tulsi and Turmeric, so do not ask for finer than you need.",
      ],
      table: {
        caption: "Common mesh numbers and their sieve apertures",
        columns: ["US mesh (ASTM E11 sieve No.)", "Nominal aperture", "WHO sieve number (µm)", "Typical use to discuss with your supplier"],
        rows: [
          ["60", "250 µm", "250", "Coarser powders for extraction or loose-tea blends"],
          ["80", "180 µm", "180", "General-purpose powder; WHO \"fine (180)\" class"],
          ["100", "150 µm", "150", "Capsule filling and blending"],
          ["120", "125 µm", "125", "WHO \"very fine (125)\" class; smoother texture"],
          ["200", "75 µm", "75", "Very fine powders for pastes and suspensions"],
        ],
      },
    },
    {
      heading: "What do moisture, loss on drying and ash tell you about a herbal powder?",
      paragraphs: [
        "Moisture and ash tell you whether the powder is dry and clean. Excess water encourages microbial growth, mould and insects, so every herbal powder needs a moisture limit. Amla powder in particular takes up moisture readily and can cake, so agree the limit and the packing together.",
        "Loss on drying and water content are not the same test. The WHO manual explains that loss on drying measures water and volatile matter together. For aromatic powders such as Tulsi or Turmeric, a loss-on-drying result therefore includes some volatile oil. If you need water alone, specify water by azeotropic (toluene) distillation, or state which method your limit is based on.",
        "Total ash measures everything left after ignition, which includes the plant's own minerals and any sand or soil stuck to it. Acid-insoluble ash is the part that survives boiling in dilute hydrochloric acid, and WHO describes it as a measure of silica, especially sand and siliceous earth. A high acid-insoluble ash is the clearest sign of poor cleaning before milling. Leaf powders such as Moringa and Neem need particular attention here, because dust settles on leaves.",
      ],
    },
    {
      heading: "Which marker compounds apply to turmeric, amla, Triphala and leaf powders?",
      paragraphs: [
        "A marker is a characteristic constituent measured to show that the powder is the right material at the expected strength. Name a marker only where a recognised one exists, and always name the test method with it, because results from different methods are not comparable.",
        "Turmeric is the clearest case. The USP monograph for Powdered Turmeric sets a minimum curcuminoid content, measured by HPLC as the sum of curcumin, desmethoxycurcumin and bisdesmethoxycurcumin on the anhydrous basis. For leaf powders such as Moringa, Neem and Tulsi, buyers often rely on identity tests and the contaminant panel instead of a single strength marker. (Ashwagandha root powder is specified in the same way, with withanolides as its usual marker.)",
      ],
      table: {
        caption: "Markers buyers commonly name for six Indian herbal powders",
        columns: ["Powder (botanical name, part)", "Marker buyers commonly name", "Usual method", "Where to look"],
        rows: [
          [
            "Turmeric Powder (Curcuma longa, rhizome)",
            "Total curcuminoids",
            "HPLC (sum of three curcuminoids); spectrophotometry is also used in trade",
            "USP Powdered Turmeric; Ph. Eur. turmeric rhizome; API monograph for Haridra",
          ],
          [
            "Amla Powder (Phyllanthus emblica, fruit)",
            "Tannins; gallic acid by HPTLC",
            "Tannin determination (WHO method) or HPTLC with a gallic acid reference",
            "API monograph for Amalaki",
          ],
          [
            "Triphala Powder (three-fruit blend)",
            "Tannins; gallic acid, chebulagic and chebulinic acid",
            "HPTLC or HPLC fingerprint showing all three fruits",
            "API formulation monographs for Triphala churna",
          ],
          [
            "Tulsi Powder (Ocimum tenuiflorum, leaf)",
            "Volatile oil, sometimes eugenol",
            "Volatile oil by distillation; GC or HPTLC for eugenol",
            "API monograph for Tulasi; agree the method in writing",
          ],
          [
            "Moringa Powder (Moringa oleifera, leaf)",
            "No single agreed strength marker",
            "Identity by microscopy and fingerprint; buyer-specific tests if needed",
            "Buyer and supplier by agreement",
          ],
          [
            "Neem Powder (Azadirachta indica, leaf)",
            "No single agreed strength marker for leaf powder",
            "Identity by microscopy and TLC fingerprint",
            "API monograph for Nimba (leaf); buyer and supplier by agreement",
          ],
        ],
      },
    },
    {
      heading: "Who sets the limits for heavy metals, microbes, pesticides and aflatoxins?",
      paragraphs: [
        "Contaminant limits are set by the market where the finished product is sold and by the product category, so the specification should copy them from that law, not from a supplier's standard sheet. The same Turmeric Powder can face different limits as a spice, as a dietary supplement ingredient or as a herbal medicine raw material.",
        "Even WHO leaves this to national rules. Its 1998 manual, reprinted in the 2011 edition, says WHO cannot recommend contaminant limits because they are too diverse and there is a lack of consensus. Use the table of authorities below, and name the regulation and its version on your specification.",
      ],
      list: [
        "European Union, food: Regulation (EU) 2023/915 sets maximum levels for contaminants, including metals and aflatoxins. Regulation (EC) No 396/2005 sets pesticide maximum residue levels.",
        "European Union, herbal medicines: the European Pharmacopoeia general monograph on herbal drugs and its general chapters on pesticide residues, elements and aflatoxins.",
        "United States, supplements: USP monographs and general chapters, used by many brands as the reference for identity, strength and contaminants.",
        "India, food and supplements: FSSAI regulations, including the Contaminants, Toxins and Residues Regulations, for products sold in India.",
        "Ayurvedic medicines: the Ayurvedic Pharmacopoeia of India (API), published by the Pharmacopoeia Commission for Indian Medicine & Homoeopathy (PCIM&H).",
        "Your own customer: retailers and brand owners often add limits stricter than the law. Include them in the first enquiry.",
      ],
    },
    {
      heading: "What should you ask about sterilisation and treatment?",
      paragraphs: [
        "Ask the supplier, for each lot, whether the powder has been treated to reduce its microbial load and how. Do not assume either way. Herbal powders that will be eaten without cooking often need lower microbial counts than the dried herb naturally has, and the treatment used can affect import, labelling and quality.",
        "The rules differ by market. The EU allows irradiation of dried aromatic herbs, spices and vegetable seasonings under Directives 1999/2/EC and 1999/3/EC, with compulsory labelling and approved facilities. The European Pharmacopoeia does not allow ethylene oxide for decontaminating herbal drugs. In 2020, ethylene oxide residues found in sesame seeds from India caused widespread recalls in the EU, so buyers now ask the question directly.",
      ],
      list: [
        "Has this lot been treated (steam, irradiation, fumigation or none)?",
        "If irradiated, where, and can the facility and dose records be shared for the lot?",
        "Has the lot been tested for ethylene oxide or other fumigant residues, if your market requires it?",
        "Will the treatment affect colour, aroma or marker content, and is the COA issued after treatment?",
      ],
    },
    {
      heading: "Worked example: a one-page specification for a turmeric powder order",
      paragraphs: [
        "A one-page specification can still be precise. The example below is for Turmeric Powder bought as a supplement ingredient. Every blank (___) is a value you fill in from your market's rules, your customer's requirements or your own data. None is a recommended limit.",
        "For a Moringa leaf powder order, keep the same structure. Replace the curcuminoid row with your colour standard (the green shade, approved against a sample), and add a limit for stem and other foreign matter.",
      ],
      table: {
        caption: "Example specification: Turmeric Powder (placeholders, not recommended values)",
        columns: ["Parameter", "Requirement", "Test method", "Notes"],
        rows: [
          ["Product", "Turmeric Powder", "—", "Common names: haldi powder"],
          ["Botanical name and part", "Curcuma longa L., dried rhizome", "Microscopy; HPTLC fingerprint", "No other Curcuma species; no added colour"],
          ["Appearance", "Yellow to orange-yellow powder, characteristic odour", "Visual and organoleptic", "Approved against the pre-shipment sample"],
          ["Particle size", "Not less than ___ % passes ___ µm (___ mesh, ASTM E11)", "Sieve analysis", "Set from your filling or blending line"],
          ["Loss on drying", "Not more than ___ %", "At 105 °C (state method)", "Or water by toluene distillation"],
          ["Total ash", "Not more than ___ %", "WHO or pharmacopoeial method", "On the dried basis"],
          ["Acid-insoluble ash", "Not more than ___ %", "WHO or pharmacopoeial method", "On the dried basis"],
          ["Total curcuminoids", "Not less than ___ %", "HPLC, USP Powdered Turmeric method", "State as-is or anhydrous basis"],
          ["Heavy metals", "Pb ___, Cd ___, As ___, Hg ___ (mg/kg)", "ICP-MS", "Limits from destination law, named here"],
          ["Microbial", "TAMC ___ cfu/g; TYMC ___ cfu/g; named pathogens absent in ___ g", "Pharmacopoeial or ISO method", "Category of the finished product"],
          ["Pesticide residues", "Comply with ___ (name the regulation)", "GC-MS/MS and LC-MS/MS multi-residue", "Request the full screen report"],
          ["Aflatoxins", "B1 ___ µg/kg; sum of B1, B2, G1, G2 ___ µg/kg", "HPLC with immunoaffinity clean-up", "Limits from destination law"],
          ["Treatment", "Declare: none / steam / irradiated", "Supplier declaration", "Ethylene oxide test if required"],
          ["Packing and labelling", "___ kg multi-wall paper bags with inner liner, lot number on each bag", "—", "Or your private-label pack"],
          ["Documents per lot", "COA against this specification; certificate of origin", "—", "Add phytosanitary certificate if your market needs it"],
        ],
      },
    },
    {
      heading: "How do you check a COA against your herbal powder specification?",
      paragraphs: [
        "Check a COA line by line against the specification, and confirm that the method and basis match before comparing numbers. A curcuminoid result by spectrophotometry is not comparable with a limit set by HPLC. An ash result on the as-is basis is not comparable with a limit on the dried basis.",
        "Then confirm that the sample represents the lot. The WHO manual gives a simple sampling rule for bulk herbal material. Sample every container when a lot has up to five; sample five containers when it has 6 to 50; sample 10% of containers above 50. For a first order, many buyers also send a retained sample to an independent laboratory accredited to ISO/IEC 17025 for the contaminant panel.",
      ],
      list: [
        "Lot number on the COA matches the bags and the commercial invoice",
        "Every parameter in your specification appears on the COA, with its method",
        "Results are on the stated basis (as-is or dried)",
        "Contaminant results come with the laboratory's report, not only a \"complies\" line",
        "A retained sample from the same lot is kept for later comparison",
      ],
    },
    {
      heading: "Buying herbal powders from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics is a supplier and exporter in Ahmedabad, India, trading since 2005 and exporting to 5+ countries. Its Ayurvedic Products range lists Moringa Powder (Moringa oleifera leaf), Turmeric Powder (Curcuma longa rhizome), Triphala Powder (Harad, Baheda and Amla fruit blend), Amla Powder (Phyllanthus emblica fruit), Neem Powder (Azadirachta indica leaf) and Tulsi Powder (Ocimum tenuiflorum leaf). Each is listed as natural grade and quoted against the buyer's specification.",
        "Send your specification with the enquiry, filled in as in the template above, and name the destination market and finished-product category. Specification and test reports for a specific lot are shared on request, so say which tests your market requires. Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms, with the COA, certificate of origin and shipping documents. If you need a phytosanitary certificate, state it in the enquiry.",
        "Custom packaging and private labelling are available for buyers who sell under their own brand, and sample terms are confirmed for each enquiry. To request a quote, COA or sample, use the form at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: ["turmeric-powder", "moringa-powder", "triphala-powder", "amla-powder", "neem-powder", "tulsi-powder"],
  relatedIndustries: ["ayurveda-and-nutraceuticals", "food-and-beverage", "cosmetics-and-personal-care"],
  relatedCategories: ["ayurvedic-products"],
  relatedGuides: ["chemical-quotation-checklist", "importing-chemicals-from-india"],
  sources: [
    { label: "World Health Organization — Quality control methods for herbal materials (2011)", href: "https://www.who.int/publications/i/item/9789241500739" },
    { label: "Pharmacopoeia Commission for Indian Medicine & Homoeopathy — Ayurvedic Pharmacopoeia of India", href: "https://pcimh.gov.in" },
    { label: "USP–NF — Powdered Turmeric monograph", href: "https://doi.usp.org/USPNF/USPNF_M2490_01_01.html" },
    { label: "EDQM — European Pharmacopoeia (herbal drugs general monograph)", href: "https://www.edqm.eu/en/european-pharmacopoeia" },
    { label: "EUR-Lex — Regulation (EU) 2023/915 on maximum levels for certain contaminants in food", href: "https://eur-lex.europa.eu/eli/reg/2023/915/oj" },
    { label: "EUR-Lex — Regulation (EC) No 396/2005 on maximum residue levels of pesticides", href: "https://eur-lex.europa.eu/eli/reg/2005/396/oj" },
    { label: "European Commission — Food irradiation legislation (Directives 1999/2/EC and 1999/3/EC)", href: "https://food.ec.europa.eu/food-safety/biological-safety/food-irradiation/legislation_en" },
    { label: "eCFR — 21 CFR Part 111, Subpart E (dietary supplement specifications and identity testing)", href: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-111/subpart-E" },
    { label: "Food Safety and Standards Authority of India (FSSAI)", href: "https://www.fssai.gov.in" },
  ],
  faqs: [
    {
      question: "What is the difference between mesh and microns in a herbal powder specification?",
      answer:
        "Mesh is the number of openings per inch of sieve wire, while microns (µm) give the actual size of each opening. An ASTM 80-mesh sieve has a 180 µm aperture. Because mesh series differ slightly between standards, state the aperture in microns and the percentage that must pass it, and give mesh only as a label.",
    },
    {
      question: "What is acid-insoluble ash, and why does it matter?",
      answer:
        "Acid-insoluble ash is the residue left after the total ash of a herbal material is boiled with dilute hydrochloric acid. It is mostly silica from sand and soil, so it shows how well the plant material was cleaned before milling. A low limit is especially useful for leaf powders such as Moringa and Neem.",
    },
    {
      question: "Should the supplier or the buyer set contaminant limits for herbal powders?",
      answer:
        "The buyer should, because the limits come from the law of the market where the finished product is sold and from its product category. A supplier's standard sheet may follow a different market. Name the regulation on your specification, for example Regulation (EU) 2023/915 for food in the EU, and ask for test results against it.",
    },
    {
      question: "Is a supplier COA enough to accept a lot of herbal powder?",
      answer:
        "A COA is the starting point, not always the end. Check that every parameter, method and basis matches your specification and that the lot number matches the goods. Many buyers also test a retained sample independently for the first orders, and in the United States supplement manufacturers must run their own identity test on each dietary ingredient.",
    },
    {
      question: "Does every herbal powder need a marker compound in its specification?",
      answer:
        "No. Use a marker only where a recognised one exists, such as curcuminoids for Turmeric Powder or tannins for Amla and Triphala. For leaf powders such as Moringa, Neem and Tulsi, identity tests, ash, moisture and contaminant limits often matter more. Where you do name a marker, name its test method too.",
    },
  ],
}

export default guide
