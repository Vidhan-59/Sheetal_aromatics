import type { ProductContentMap } from "./types"

export const industrialContent: ProductContentMap = {
  /* ------------------------------------ Metals -------------------------- */
  /*
   * Regulatory references checked against primary sources (Dec 2026): Basel Convention
   * Annex IX B1120 and Annex VIII A2030 (basel.int); HOWM Rules 2016 Schedule IV entry
   * "spent catalyst containing nickel, cadmium, zinc, copper, arsenic, vanadium and cobalt".
   * Worded as buyer guidance, never as legal advice. The owner confirmed (13 Dec 2026) that
   * Sheetal Aromatics is the supplier of this material.
   */
  "nickel-spent-catalyst": {
    overview:
      "Nickel spent catalyst is a used nickel–zinc oxide catalyst sold as a secondary raw material for nickel recovery. Our current material assays at a typical 27.33% nickel (Ni) and 35.03% zinc oxide (ZnO). Sheetal Aromatics offers it from Ahmedabad, India to authorised nickel recyclers, refiners and smelters, with an assay report for every lot.",
    sections: [
      {
        heading: "Composition & assay",
        paragraphs: [
          "The key-facts table gives the typical analysis of the material on offer: 27.331% nickel (Ni), 35.032% zinc oxide (ZnO), 20.835% sulphur expressed as sulphur trioxide (SO₃) and 10.427% aluminium oxide (Al₂O₃). The balance of about 6.4% is moisture, loss on ignition and minor constituents.",
          "The nickel content of spent catalysts varies widely with the original catalyst and the process it served, so each lot is assayed and the assay report for that lot comes with the offer. If your process is sensitive to sulphur, zinc or alumina, give us your limits and we will check them against the lot's assay before quoting.",
        ],
      },
      {
        heading: "Who buys nickel spent catalyst",
        paragraphs: ["Spent nickel catalyst is bought by businesses that recover the metal rather than reuse the catalyst:"],
        list: [
          "Nickel recyclers and refiners authorised to process nickel-bearing wastes",
          "Hydrometallurgical plants that leach the material and produce nickel salts such as nickel sulphate",
          "Pyrometallurgical smelters that use it as a source of nickel for nickel-bearing alloys",
          "Processors that also recover the zinc content as a second product",
        ],
      },
      {
        heading: "How nickel is recovered from spent catalyst",
        paragraphs: [
          "There are two main routes. In hydrometallurgical processing the catalyst is leached, commonly with sulphuric acid, to dissolve the nickel, and the solution is purified to produce nickel sulphate or other nickel salts. In pyrometallurgical processing the material is smelted with fluxes and a reductant, and the nickel reports to a nickel-bearing alloy. Zinc oxide also dissolves in an acid leach, so some flowsheets recover zinc as a co-product.",
        ],
      },
      {
        heading: "Packing, sampling & documents",
        paragraphs: [
          "Physical form, packing, lot size and current availability are confirmed with each offer.",
          "Every lot comes with an assay report (certificate of analysis), and a safety data sheet (SDS) is available on request. Sampling is arranged per lot: tell us the quantity you need and where it should go, and we will confirm whether a representative sample can be sent under the rules that apply to moving the material.",
        ],
      },
      {
        heading: "Regulatory & shipping notes",
        paragraphs: [
          "Under the Basel Convention, spent catalysts containing transition metals such as nickel and zinc are listed in Annex IX as entry B1120, and are not treated as hazardous wastes unless a lot contains Annex I constituents to an extent that gives it an Annex III hazardous characteristic. Such a lot falls under Annex VIII entry A2030 (waste catalysts) instead. The lot's analysis and SDS decide which applies.",
          "In India, the handling, recycling, import and export of hazardous wastes are governed by the Hazardous and Other Wastes (Management and Transboundary Movement) Rules, 2016. Spent catalyst containing nickel, cadmium, zinc, copper, arsenic, vanadium and cobalt is listed in Schedule IV of the Rules, so it goes only to recyclers and reprocessors authorised by their State Pollution Control Board. Please include your authorisation details with the enquiry. Within India the material moves by authorised transport with the manifest the Rules require.",
          "Shipments of spent nickel catalyst in Indian customs records are commonly declared under HS 2620 99 00 (other slag, ash and residues containing metals or their compounds); the final classification is confirmed for each shipment. A cross-border shipment also needs the permissions of the exporting and importing countries, and whether a given lot can be exported depends on its classification.",
          "This is general buyer guidance, not legal advice. Confirm the classification and the permits that apply to your own operation.",
        ],
        links: [
          { label: "Export from India: terms and documents", href: "/export" },
          { label: "How to ship dangerous goods from India", href: "/guides/ship-dangerous-goods-from-india" },
          { label: "Importing chemicals from India", href: "/guides/importing-chemicals-from-india" },
        ],
      },
      {
        heading: "Handling & safety",
        paragraphs: [
          "Nickel compounds can cause allergic skin reactions, and many are classified as carcinogenic by inhalation, so the main exposure to control is dust. Handle the material in a way that keeps dust down, with local exhaust ventilation where possible, and wear gloves, a suitable respirator and eye protection. Store it dry and covered, away from acids. Follow the SDS for the lot, available on request.",
        ],
      },
      {
        heading: "How to request a quote",
        paragraphs: [
          "Send the quantity you want, the delivery location, your authorisation details and any limits on sulphur, zinc or alumina. We reply with the current lot's assay report, the lot size and a price. Use the form below, WhatsApp or a phone call.",
        ],
        links: [
          { label: "Request a quote", href: "/request-a-quote?product=Nickel%20Spent%20Catalyst" },
          { label: "What to include in a chemical quotation request", href: "/guides/chemical-quotation-checklist" },
          { label: "All metals", href: "/products/metals" },
        ],
      },
    ],
    faqs: [
      {
        question: "What is nickel spent catalyst and what does it contain?",
        answer:
          "Nickel spent catalyst is a nickel-bearing catalyst that has reached the end of its working life and is sold for metal recovery. The material we offer is a nickel–zinc oxide type with a typical analysis of 27.331% nickel, 35.032% zinc oxide, 20.835% sulphur expressed as SO₃ and 10.427% aluminium oxide, plus about 6.4% moisture, loss on ignition and minor constituents.",
      },
      {
        question: "What is the nickel content of your spent catalyst?",
        answer:
          "The typical nickel content is 27.331% Ni. Every lot is assayed, and the assay report for the lot on offer comes with the quotation, so you can evaluate it on its measured nickel content rather than on a typical figure. The same report gives zinc oxide, sulphur (as SO₃) and aluminium oxide.",
      },
      {
        question: "What HS code is used for spent nickel catalyst?",
        answer:
          "Shipments of spent nickel catalyst in Indian customs records are commonly declared under HS 2620 99 00, which covers other slag, ash and residues containing metals or their compounds. The final classification depends on the lot and is confirmed for each shipment, so check it with your customs broker before booking.",
      },
      {
        question: "Is spent nickel catalyst a hazardous waste under the Basel Convention?",
        answer:
          "It depends on the lot. Spent catalysts containing transition metals such as nickel and zinc are listed in Annex IX of the Basel Convention as entry B1120, which is not treated as hazardous. A lot containing Annex I constituents to an extent that gives it an Annex III hazardous characteristic falls under Annex VIII entry A2030 instead. The lot's analysis and SDS decide which applies.",
      },
      {
        question: "Who buys spent nickel catalyst in India?",
        answer:
          "Buyers are recyclers, refiners and smelters authorised by their State Pollution Control Board to recycle or reprocess nickel-bearing wastes under the Hazardous and Other Wastes Rules, 2016. Hydrometallurgical plants leach it to make nickel salts such as nickel sulphate, and pyrometallurgical smelters use it as a nickel source for alloys. Some processors also recover the zinc.",
      },
      {
        question: "How is nickel recovered from spent catalyst?",
        answer:
          "Two routes are common. Hydrometallurgical plants leach the catalyst, often with sulphuric acid, then purify the solution to produce nickel sulphate or other nickel salts. Pyrometallurgical plants smelt it with fluxes and a reductant so that the nickel reports to a nickel-bearing alloy. Because zinc oxide also dissolves in acid, some leaching flowsheets recover zinc as a second product.",
      },
      {
        question: "Can Sheetal Aromatics supply a sample and an assay report?",
        answer:
          // TODO(owner): confirm the sample policy for this material.
          "Every lot comes with an assay report (certificate of analysis), and a safety data sheet is available on request. Sampling is arranged per lot: tell us the quantity you need and where it should go, and we will confirm whether a representative sample can be sent under the rules that apply to moving the material.",
      },
    ],
  },
  iodine: {
    overview:
      "Iodine (CAS 7553-56-2, formula I2, 253.81 g/mol) is a halogen that forms greyish-black, lustrous crystals and gives off a violet vapour, subliming slowly even at room temperature. Although it sits in our metals range alongside other high-purity elements, it is chemically a non-metal. Resublimed iodine is listed for pharmaceutical manufacturing, antiseptic preparations, industrial chemistry and laboratory work. It is typically offered at 99.5% as resublimed crystals, with the final specification confirmed against your requirement on enquiry. When requesting a quotation, state the grade or pharmacopoeial monograph you work to, the assay and any impurity limits, the quantity and packing required, and the destination country.",
    faqs: [
      {
        question: "What is resublimed iodine, and what is its CAS number?",
        answer:
          "Resublimed iodine is elemental iodine, I2 (CAS 7553-56-2, 253.81 g/mol), purified by sublimation: the solid is turned into vapour and condensed back into crystals, leaving non-volatile impurities behind. It is also sold simply as iodine crystals. It is typically offered at 99.5% as resublimed crystals, with the final specification confirmed against your requirement on enquiry.",
      },
      {
        question: "What is iodine used for?",
        answer:
          "Iodine is a raw material for pharmaceutical manufacturing and for antiseptic preparations such as iodine tinctures and povidone-iodine, which is made by complexing iodine with polyvinylpyrrolidone. Industrially it is used to make iodides, iodates and organic iodine compounds, and it catalyses some organic reactions. In laboratories it is a standard reagent for iodometric titrations and for staining, for example to show spots on TLC plates.",
      },
      {
        question: "Is iodine a metal?",
        answer:
          "No. Iodine is a halogen in group 17 of the periodic table, alongside fluorine, chlorine and bromine, and is classed as a non-metal, even though its crystals have a metallic lustre. We group it with selenium and sodium in our range of high-purity elements, which is why it appears under metals on this site.",
      },
      {
        question: "How should iodine be stored and handled?",
        answer:
          "Iodine sublimes slowly at room temperature, and its vapour is irritating and corrosive to many metals. It is normally kept in tightly closed, light-resistant containers in a cool, dry, well-ventilated store, away from ammonia, reducing agents and reactive metals such as powdered aluminium or the alkali metals. Handle it with suitable gloves and eye protection and avoid breathing the vapour. Refer to the SDS, available on request.",
      },
    ],
  },
  "selenium-metal-powder": {
    faqs: [
      {
        question: "What is selenium metal powder, and what is its CAS number?",
        answer:
          "Selenium metal powder is elemental selenium, Se (CAS 7782-49-2, 78.97 g/mol), in finely divided form. It is also called elemental selenium or grey selenium, the name for the most stable, metallic-looking form of the element. It is typically offered at 99.9% as a powder, with the final specification confirmed against your requirement on enquiry. COA and SDS are available on request for a specific enquiry.",
      },
      {
        question: "What is selenium powder used for?",
        answer:
          "In glassmaking, small additions of selenium decolourise glass by masking the green tint caused by iron, while larger additions give pink or, combined with cadmium sulphide, ruby-red glass. Selenium is also used in electronics, in photoconductive and semiconductor materials, and in metallurgy, where it is added to some steels and copper alloys to improve machinability. Laboratories use it as a source of the element for research and synthesis.",
      },
      {
        question: "What should I specify when requesting a quote for selenium powder?",
        answer:
          "State the purity you need (99.9% is the typical catalogue grade), the particle size or mesh, any trace-metal limits that matter for your application, and the quantity, packing and destination. A glass batch and an electronics or laboratory application can call for different particle sizes and impurity profiles, so describing the end use helps us confirm the right specification.",
      },
      {
        question: "How should selenium powder be stored and handled?",
        answer:
          "Selenium is classified as toxic if swallowed or inhaled, with a risk of organ damage from prolonged or repeated exposure. Handle the powder in a way that avoids raising dust, with local exhaust ventilation and suitable protective equipment, and keep it in tightly closed containers in a cool, dry place away from strong acids and oxidising agents. Refer to the SDS, available on request.",
      },
    ],
  },
  "sodium-metal": {
    faqs: [
      {
        question: "What is sodium metal, and what is its CAS number?",
        answer:
          "Sodium metal is elemental sodium, Na (CAS 7440-23-5, 22.99 g/mol), a soft, silvery-white alkali metal that tarnishes rapidly in air. It melts at about 97.8 °C and boils at 883 °C, and with a density of 0.968 g/cm³ at 20 °C it is lighter than water. It is also known as natrium or Na metal.",
      },
      {
        question: "What is sodium metal used for in chemical synthesis?",
        answer:
          "Sodium is a strong reducing agent. Organic chemists use it in dissolving-metal reductions such as the Birch reduction in liquid ammonia and the Bouveault–Blanc reduction of esters, and it reacts with alcohols to give sodium alkoxides such as sodium methoxide and sodium ethoxide. It is also used to reduce metal halides to the free metals, and in laboratories to dry certain solvents.",
      },
      {
        question: "How is sodium metal stored and handled?",
        answer:
          "Sodium reacts vigorously with water and moist air, releasing hydrogen that can ignite, so it is kept under dry mineral oil or an inert gas in sealed containers, away from water, acids, oxidising agents and halogenated solvents. Water must never be used on a sodium fire; dry sand or a Class D extinguisher is used instead. Refer to the SDS, available on request.",
      },
      {
        question: "How is sodium metal transported?",
        answer:
          "Sodium is a dangerous good for transport: UN 1428, Class 4.3, the class for substances that give off flammable gases in contact with water, in packing group I. Packaging, labelling and documents follow the dangerous-goods rules for the chosen mode of transport, and air carriage is heavily restricted, so the destination and route shape both the packing and the freight quotation.",
      },
    ],
  },

  /* ------------------------------ Pharma Intermediates ------------------ */
  "2-mercapto-5-methoxybenzimidazole": {
    faqs: [
      {
        question: "What are the other names and the CAS number of 2-mercapto-5-methoxybenzimidazole?",
        answer:
          "2-Mercapto-5-methoxybenzimidazole (CAS 37052-78-1, C8H8N2OS, 180.23 g/mol) is also sold as 5-methoxy-2-mercaptobenzimidazole or 5-methoxy-1H-benzimidazole-2-thiol, and is sometimes abbreviated MMBI. Like other 2-mercaptobenzimidazoles it exists in thiol and thione forms, so it also appears as 5-methoxy-1,3-dihydro-2H-benzimidazole-2-thione. Because the ring NH shifts between the two nitrogens, some sources number the methoxy group as position 6.",
      },
      {
        question: "What is 2-mercapto-5-methoxybenzimidazole used for?",
        answer:
          "It is best known as the benzimidazole building block for omeprazole-class proton-pump inhibitors. In the published routes, its sulphur atom is alkylated with a substituted 2-(chloromethyl)pyridine to give a thioether, which is then oxidised to the sulphoxide found in omeprazole and in its single-enantiomer form, esomeprazole. It is also used more widely in fine chemical synthesis and research.",
      },
      {
        question: "How does it differ from 2-mercaptobenzimidazole?",
        answer:
          "The two share the benzimidazole-2-thiol core, but this compound carries a methoxy group on the benzene ring: C8H8N2OS (CAS 37052-78-1) against C7H6N2S (CAS 583-39-1) for unsubstituted 2-mercaptobenzimidazole. The ring substitution carries through to the finished molecule, so the methoxy compound leads to omeprazole-type structures and the unsubstituted one to others in the class, such as lansoprazole and rabeprazole. Both are in our catalogue.",
      },
      {
        question: "What should a buyer specify when enquiring?",
        answer:
          "There is no fixed catalogue grade for this intermediate, so send the assay and test method, limits for related substances and loss on drying, and the quantity, packing and destination. Your specification is checked against these points before a quotation is issued, and any parameter your process depends on should be named explicitly. COA and SDS are available on request for a specific enquiry.",
      },
    ],
  },
  "2-mercapto-benzimidazole": {
    overview:
      "2-Mercaptobenzimidazole (1H-benzimidazole-2-thiol, often shortened to MBI; CAS 583-39-1; C7H6N2S, 150.20 g/mol) is the parent benzimidazole-2-thiol: a fused benzene and imidazole ring with a sulphur group on the carbon between the two ring nitrogens. It is used as a building block in pharmaceutical synthesis and fine chemical manufacturing, and as an industrial additive, notably as an antioxidant in rubber compounding. It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry. When asking for a quotation, give the assay and impurity limits you work to, the intended application, and the quantity, packing and destination.",
    faqs: [
      {
        question: "What is the CAS number of 2-mercaptobenzimidazole, and what are its synonyms?",
        answer:
          "2-Mercaptobenzimidazole has CAS 583-39-1, molecular formula C7H6N2S and molecular weight 150.20 g/mol. Synonyms include 1H-benzimidazole-2-thiol, 2-benzimidazolethiol and MBI. In the solid state it exists mainly as the thione tautomer, 1,3-dihydro-2H-benzimidazole-2-thione, so that name also appears in the literature.",
      },
      {
        question: "What is 2-mercaptobenzimidazole used for?",
        answer:
          "In pharmaceutical synthesis, 2-mercaptobenzimidazole is the benzimidazole building block in published routes to proton-pump inhibitors such as lansoprazole and rabeprazole, where its sulphur is alkylated and later oxidised. Outside pharmaceuticals it is used as an antioxidant in rubber compounding and has been studied as a corrosion inhibitor for copper. Each use calls for a different specification, so state your application when you enquire.",
      },
      {
        question: "Is 2-mercaptobenzimidazole the same as 2-mercaptobenzothiazole?",
        answer:
          "No, although the names are often confused. 2-Mercaptobenzothiazole (MBT, CAS 149-30-4) has a sulphur and a nitrogen atom in its five-membered ring and is mainly used as a rubber vulcanisation accelerator. 2-Mercaptobenzimidazole (MBI, CAS 583-39-1) has two nitrogen atoms in that ring and is used as a pharmaceutical intermediate and rubber antioxidant. Quote the CAS number on your enquiry to avoid a mix-up.",
      },
      {
        question: "What grade of 2-mercaptobenzimidazole is offered?",
        answer:
          "It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry. Pharmaceutical and rubber applications usually call for different specifications, so tell us the end use and the parameters you test against, such as assay, related substances or loss on drying. COA and SDS are available on request for a specific enquiry.",
      },
    ],
  },
  "diphenyl-acetonitrile": {
    overview:
      "Diphenylacetonitrile (2,2-diphenylacetonitrile, also called benzhydryl cyanide or α-phenylbenzeneacetonitrile; CAS 86-29-3; C14H11N, 193.24 g/mol) is an aromatic nitrile in which a single carbon carries two phenyl rings, one hydrogen and a cyano group. That hydrogen is acidic enough to be removed by base, so the carbon can be alkylated, which makes the compound a building block in pharmaceutical synthesis and fine chemical manufacturing. It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry. Quotation requests should state the assay, impurity limits, quantity, packing, destination and intended end use.",
    faqs: [
      {
        question: "What is diphenylacetonitrile, and what is its CAS number?",
        answer:
          "Diphenylacetonitrile is (C6H5)2CHCN, CAS 86-29-3, with a molecular weight of 193.24 g/mol. It is also listed as 2,2-diphenylacetonitrile, benzhydryl cyanide, diphenylmethyl cyanide and α-phenylbenzeneacetonitrile. It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry.",
      },
      {
        question: "How is diphenylacetonitrile used in synthesis?",
        answer:
          "Its reactive site is the carbon bearing both phenyl rings and the nitrile. Deprotonation with a base turns that carbon into a nucleophile that can be alkylated, building a fully substituted carbon carrying two phenyl groups, while the nitrile can later be hydrolysed to an amide or acid, or reduced to an amine. These steps make it a building block in pharmaceutical synthesis.",
      },
      {
        question: "How does diphenylacetonitrile relate to diphenylacetic acid?",
        answer:
          "Hydrolysis of the nitrile group in diphenylacetonitrile gives diphenylacetic acid (CAS 117-34-0), so the two share the same diphenylmethyl framework. Process chemists choose between them according to the next step: the nitrile for base-mediated alkylation or where the nitrogen is to be kept, the acid where an ester, amide or acid chloride is needed. Both are listed in our catalogue.",
      },
      {
        question: "Are there conditions on the supply of diphenylacetonitrile?",
        answer:
          "Yes. Supply of diphenylacetonitrile is subject to buyer documentation, such as details of the end user and intended use, and to the regulations that apply in India and in the destination country. Please include your company details, end use and destination with the enquiry so that these can be reviewed before a quotation is issued.",
      },
    ],
  },
  "diphenyl-acetic-acid": {
    overview:
      "Diphenylacetic acid (2,2-diphenylacetic acid, also listed as α-phenylphenylacetic acid; CAS 117-34-0; C14H12O2, 212.24 g/mol) is a carboxylic acid whose alpha carbon carries two phenyl rings. It is generally described as a white crystalline solid. In pharmaceutical synthesis and fine chemical manufacturing it serves as a building block for introducing the diphenylacetyl group, usually after conversion to an ester, an amide or the acid chloride. It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry. With your request, include the assay, impurity limits, quantity, packing and destination.",
    faqs: [
      {
        question: "What is the CAS number of diphenylacetic acid?",
        answer:
          "Diphenylacetic acid has CAS 117-34-0. Its formula is C14H12O2, written structurally as (C6H5)2CHCOOH, and its molecular weight is 212.24 g/mol. Synonyms include 2,2-diphenylacetic acid, α-phenylphenylacetic acid and diphenylethanoic acid. It has no stereocentre, because its alpha carbon carries two identical phenyl groups, so there is no racemate or enantiomer to specify.",
      },
      {
        question: "What is diphenylacetic acid used for?",
        answer:
          "It is used as a building block in pharmaceutical synthesis and fine chemical manufacturing. The carboxylic acid is usually activated, for example as diphenylacetyl chloride, or converted into esters and amides, so that the diphenylmethyl unit is carried into the target molecule. If your next step is sensitive to particular impurities, tell us which ones when you enquire.",
      },
      {
        question: "Can diphenylacetic acid be made from diphenylacetonitrile?",
        answer:
          "Yes. In published chemistry, hydrolysis of diphenylacetonitrile (CAS 86-29-3) under acidic or basic conditions converts its nitrile group into a carboxylic acid, giving diphenylacetic acid. Both compounds are in our catalogue, which helps if your route moves from one to the other or if you are comparing a nitrile-based and an acid-based approach to the same diphenylmethyl intermediate.",
      },
      {
        question: "What grade of diphenylacetic acid is offered, and what documents are available?",
        answer:
          "It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry. If your process depends on limits for specific impurities, moisture or melting range, list them in the enquiry along with the quantity, packing and destination. COA and SDS are available on request for a specific enquiry.",
      },
    ],
  },
  "dimethyl-isopropyl-chloride-hydrochloride": {
    overview:
      "Dimethyl Isopropyl Chloride Hydrochloride is listed in our catalogue as a specialised intermediate for pharmaceutical synthesis and fine chemical manufacturing, supplied against the customer's specification. It is a hydrochloride salt handled as a solid and is typically offered at 98%+, with the final specification confirmed against your requirement on enquiry. Trade names for intermediates of this kind are not always used consistently between suppliers, and this name can be read in more than one way, so we ask buyers to identify the exact compound by CAS number, structure or the specification they work to. Please also include the quantity, packing, destination and intended end use.",
    faqs: [
      {
        question: "What is the CAS number of Dimethyl Isopropyl Chloride Hydrochloride?",
        answer:
          "Our catalogue does not give a CAS number for this product, because the trade name alone does not pin down a single structure. To make sure the right material is quoted, send the CAS number, full chemical name or structure that your specification uses, and we will confirm the identity before issuing a quotation.",
      },
      {
        question: "What grade of Dimethyl Isopropyl Chloride Hydrochloride is offered?",
        answer:
          "It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry. Include the assay, impurity and moisture limits you test against. COA and SDS are available on request for a specific enquiry, once the exact compound has been confirmed.",
      },
      {
        question: "Are there conditions on the supply of Dimethyl Isopropyl Chloride Hydrochloride?",
        answer:
          "Supply is subject to buyer documentation, such as details of the end user and intended use, and to the regulations that apply in India and in the destination country. Sharing your company details, end use and destination with the enquiry allows these checks to be completed alongside confirmation of the product's identity.",
      },
    ],
  },
  "benzhydryl-thioacetamide": {
    overview:
      "Benzhydryl thioacetamide, more precisely 2-(benzhydrylthio)acetamide or 2-[(diphenylmethyl)thio]acetamide (CAS 68524-30-1; C15H15NOS, 257.35 g/mol), joins a diphenylmethyl (benzhydryl) group through a sulphur atom to an acetamide. Despite the trade name, the sulphur forms a thioether link and the molecule is not a thioamide. It is used as a building block in pharmaceutical synthesis and fine chemical manufacturing, and the spelling \"benhydryl\" is also seen in trade. It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry. Please state the assay, impurity limits, quantity, packing, destination and intended end use when requesting a quotation.",
    faqs: [
      {
        question: "What is the CAS number of benzhydryl thioacetamide?",
        answer:
          "Benzhydryl thioacetamide, 2-[(diphenylmethyl)thio]acetamide, has CAS 68524-30-1, formula C15H15NOS and molecular weight 257.35 g/mol. It also appears as 2-(benzhydrylthio)acetamide and, with common misspellings, benzyldryl or benhydryl thioacetamide. Structurally it is (C6H5)2CH-S-CH2-CONH2: a benzhydryl group, a thioether sulphur and a primary amide.",
      },
      {
        question: "Is benzhydryl thioacetamide the same as thioacetamide?",
        answer:
          "No. Thioacetamide (CAS 62-55-5) is a small thioamide, CH3CSNH2, in which sulphur replaces the carbonyl oxygen. Benzhydryl thioacetamide is a different, larger molecule: an ordinary acetamide whose CH2 group is bonded through sulphur to a benzhydryl group. Its trade name is a shortened form of 2-(benzhydrylthio)acetamide, which is why the two are easily confused, so always quote the CAS number.",
      },
      {
        question: "What is benzhydryl thioacetamide used for?",
        answer:
          "Benzhydryl thioacetamide is documented in the patent literature as an intermediate for modafinil, a prescription medicine that is a controlled substance in some countries. Buyers are normally licensed manufacturers and laboratories. Because impurities can carry over in multi-step routes, state the assay, related-substance limits and moisture limit your next step needs. It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry.",
      },
      {
        question: "Are there conditions on the supply of benzhydryl thioacetamide?",
        answer:
          "Yes. Supply of benzhydryl thioacetamide is subject to buyer documentation, including the end user and intended use, and to the regulations applicable in India and in the destination country. Include your company details and end use with the enquiry. COA and SDS are available on request for a specific enquiry once these details have been reviewed.",
      },
    ],
  },
  "2-2-diphenyl-4-bromo-butyronitrile": {
    overview:
      "2,2-Diphenyl-4-bromobutyronitrile, named 4-bromo-2,2-diphenylbutanenitrile under IUPAC rules (CAS 39186-58-8; C16H14BrN, 300.19 g/mol), is a nitrile with two phenyl rings on the carbon next to the cyano group and a primary bromide at the end of a two-carbon chain. The bromide is a good leaving group, so the compound is used to attach its diphenyl nitrile framework to amines and other nucleophiles in multi-step pharmaceutical synthesis and fine chemical manufacturing. It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry. Quotation requests should give the assay, impurity limits, quantity, packing, destination and intended end use.",
    faqs: [
      {
        question: "What is the CAS number and IUPAC name of 2,2-diphenyl-4-bromobutyronitrile?",
        answer:
          "Its CAS number is 39186-58-8 and its IUPAC name is 4-bromo-2,2-diphenylbutanenitrile. The formula is C16H14BrN and the molecular weight 300.19 g/mol. It is also listed as 4-bromo-2,2-diphenylbutyronitrile; the different word order in trade names describes the same compound, BrCH2CH2C(C6H5)2CN.",
      },
      {
        question: "How is 2,2-diphenyl-4-bromobutyronitrile used in synthesis?",
        answer:
          "The terminal carbon-bromine bond is the reactive site: amines, alkoxides and other nucleophiles displace the bromide, linking the diphenyl nitrile fragment to a new molecule. The nitrile, held on a fully substituted carbon, usually survives that step and can be transformed later. This makes the compound a building block in multi-step pharmaceutical synthesis rather than an end product.",
      },
      {
        question: "Are there conditions on the supply of 2,2-diphenyl-4-bromobutyronitrile?",
        answer:
          "Yes. Supply of this brominated intermediate is subject to buyer documentation, such as details of the end user and intended use, and to the regulations that apply in India and in the destination country. Send your company details, end use and destination with the enquiry so these can be reviewed before a quotation is issued.",
      },
      {
        question: "How should 2,2-diphenyl-4-bromobutyronitrile be stored and handled?",
        answer:
          "As an alkyl bromide it can react with bases, amines and other nucleophiles, so it is normally kept in tightly closed containers in a cool, dry place away from those materials and from strong oxidising agents. Avoid skin contact and breathing dust, and use suitable gloves and eye protection. Refer to the SDS, available on request.",
      },
    ],
  },
  "2-phenyl-butyric-acid": {
    overview:
      "2-Phenylbutyric acid (2-phenylbutanoic acid, also called α-ethylphenylacetic acid; CAS 90-27-7; C10H12O2, 164.20 g/mol) is a carboxylic acid with a phenyl ring and an ethyl group on the alpha carbon. That carbon is a stereocentre, and CAS 90-27-7 covers the compound without defined stereochemistry, normally the racemate. It is used as a building block in pharmaceutical synthesis and fine chemical manufacturing. It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry. When requesting a quotation, state the assay, whether racemic material or a single enantiomer is needed, impurity limits, quantity, packing and destination.",
    faqs: [
      {
        question: "What is the CAS number of 2-phenylbutyric acid?",
        answer:
          "2-Phenylbutyric acid has CAS 90-27-7, formula C10H12O2 and molecular weight 164.20 g/mol. It is also called 2-phenylbutanoic acid and α-ethylphenylacetic acid, and its structure is C6H5CH(C2H5)COOH. The CAS number refers to the compound without specified stereochemistry; the individual (R) and (S) enantiomers are registered under their own CAS numbers.",
      },
      {
        question: "Is 2-phenylbutyric acid the same as 4-phenylbutyric acid?",
        answer:
          "No. They are positional isomers with the same formula, C10H12O2. In 2-phenylbutyric acid (CAS 90-27-7) the phenyl ring sits on the carbon next to the carboxylic acid group; in 4-phenylbutyric acid (CAS 1821-12-1) it sits at the far end of the chain. They have different properties and uses, so quote the CAS number when you enquire.",
      },
      {
        question: "Is 2-phenylbutyric acid racemic, and can a single enantiomer be supplied?",
        answer:
          "Material sold under CAS 90-27-7 has no defined stereochemistry and is normally the racemate, an equal mixture of the (R) and (S) forms. If your route needs one enantiomer, or an optical rotation or enantiomeric purity limit, state it clearly in the enquiry so we can confirm what can be supplied before quoting.",
      },
      {
        question: "What is 2-phenylbutyric acid used for?",
        answer:
          "It is used as a building block in pharmaceutical synthesis and fine chemical manufacturing, typically after conversion to an ester, amide or acid chloride that carries the 2-phenylbutanoyl group into a larger molecule. It is typically offered at 98%+ as a solid, with the final specification confirmed against your requirement on enquiry. COA and SDS are available on request for a specific enquiry.",
      },
    ],
  },

  /* ---------------------------- Phase Transfer Catalysts ---------------- */
  "benzyl-triethyl-ammonium-chloride": {
    faqs: [
      {
        question: "TEBAC or TBAB: which phase transfer catalyst should I choose?",
        answer:
          "TEBAC (benzyl triethyl ammonium chloride, 13 carbons) is relatively hydrophilic and suits reactions with concentrated aqueous sodium hydroxide, such as dichlorocarbene chemistry. TBAB (tetrabutyl ammonium bromide, 16 carbons) is more lipophilic and is the general-purpose choice for alkylation and substitution. For a new reaction, trial both; the PTC selection guide compares them in detail.",
      },
      {
        question: "What is TEBAC, and what is its CAS number?",
        answer:
          "TEBAC is benzyl triethyl ammonium chloride, CAS 56-37-1, formula C13H22ClN, molecular weight 227.77 g/mol. It is also sold as TEBA, BTEAC and triethylbenzylammonium chloride, all names for the same quaternary ammonium salt with one benzyl and three ethyl groups on nitrogen. It is supplied as a crystalline powder, with the specification confirmed against your requirement on enquiry. COA and SDS are available on request for a specific enquiry.",
      },
      {
        question: "Which reactions is TEBAC typically used for?",
        answer:
          "TEBAC is a classic catalyst for two-phase reactions run with concentrated aqueous sodium hydroxide. Typical examples are C-alkylation of active methylene compounds such as phenylacetonitrile, generation of dichlorocarbene from chloroform for cyclopropanation, and O- and N-alkylations. Its relatively hydrophilic cation works well at the interface between the organic phase and concentrated caustic.",
      },
      {
        question: "Should I choose TEBAC or benzyl tributyl ammonium chloride (BTBAC)?",
        answer:
          "Both are benzyl quaternary ammonium chlorides, but TEBAC has three ethyl groups (13 carbons in the cation) while BTBAC has three butyl groups (19 carbons). TEBAC is more hydrophilic and suits interfacial reactions with concentrated sodium hydroxide; BTBAC is more organic-soluble and is preferred when the anion is hard to extract or the organic phase is non-polar. Our phase transfer catalyst selection guide covers this choice.",
      },
      {
        question: "How should TEBAC be stored?",
        answer:
          "TEBAC absorbs moisture from the air, which can cause caking and changes the amount of active catalyst in each kilogram weighed out. Keep containers tightly closed in a cool, dry place and reseal them promptly after use, and check water content if exact catalyst loading matters to your process. Refer to the SDS, available on request.",
      },
    ],
  },
  "benzyl-tributyl-ammonium-chloride": {
    faqs: [
      {
        question: "What is BTBAC, and what is its CAS number?",
        answer:
          "BTBAC is benzyl tributyl ammonium chloride, CAS 23616-79-7, formula C19H34ClN, molecular weight 311.94 g/mol. It is also known as benzyltributylammonium chloride and tributylbenzylammonium chloride. It is supplied as a crystalline powder, with the specification confirmed against your requirement on enquiry. COA and SDS are available on request for a specific enquiry.",
      },
      {
        question: "How does BTBAC compare with TBAB?",
        answer:
          "Both carry butyl chains on nitrogen. TBAB has four butyl groups and a bromide counter-ion (16 carbons in the cation), while BTBAC swaps one butyl for a benzyl group and pairs it with chloride (19 carbons). BTBAC is therefore somewhat more lipophilic, and its chloride avoids introducing bromide where that matters. TBAB remains the more common general-purpose choice; see our phase transfer catalyst selection guide.",
      },
      {
        question: "When is BTBAC preferred over TEBAC?",
        answer:
          "Choose BTBAC when the reaction runs in a non-polar organic solvent, or when the anion being transferred is strongly hydrated and hard to pull out of water. Its three butyl groups keep more of the catalyst in the organic phase than the ethyl groups of TEBAC do. For interfacial reactions with concentrated sodium hydroxide, such as dichlorocarbene generation, the more hydrophilic TEBAC is usually the starting point.",
      },
      {
        question: "How should BTBAC be stored, and what should I specify?",
        answer:
          "Like most quaternary ammonium salts, BTBAC should be kept in tightly closed containers in a cool, dry place, because absorbed moisture changes the effective catalyst loading. When enquiring, state the assay, moisture limit and pack size you need, together with the reaction type, so the specification can be matched to your process. Refer to the SDS, available on request.",
      },
    ],
  },
  "phenyl-trimethyl-ammonium-chloride": {
    faqs: [
      {
        question: "What is PTMAC, and what is its CAS number?",
        answer:
          "PTMAC is phenyl trimethyl ammonium chloride, C6H5N(CH3)3+ Cl-, with CAS 138-24-9, formula C9H14ClN and molecular weight 171.67 g/mol. Its other names are N,N,N-trimethylanilinium chloride and trimethylphenylammonium chloride. It is supplied as a crystalline powder, with the specification confirmed against your requirement on enquiry. COA and SDS are available on request for a specific enquiry.",
      },
      {
        question: "How does PTMAC differ from benzyl quaternary ammonium catalysts such as TEBAC?",
        answer:
          "In PTMAC the nitrogen is bonded directly to the benzene ring, whereas in TEBAC a CH2 group separates them. With only nine carbons, the PTMAC cation is small and fairly hydrophilic, so it carries anions into non-polar solvents less readily than larger quaternary salts. On heating, aryltrimethylammonium salts can also transfer a methyl group to nucleophiles, releasing N,N-dimethylaniline, so PTMAC is used as a reagent as well as a catalyst.",
      },
      {
        question: "How should PTMAC be stored?",
        answer:
          "PTMAC is hygroscopic, so keep it in tightly closed containers in a dry place and reseal them after each use. Because aryltrimethylammonium salts can break down on strong heating to N,N-dimethylaniline and a methyl halide, avoid prolonged exposure to high temperatures during storage or drying. Refer to the SDS, available on request.",
      },
    ],
  },
  "benzyl-triphenyl-phosphonium-chloride": {
    faqs: [
      {
        question: "What is BTPPC, and what is its CAS number?",
        answer:
          "BTPPC is benzyl triphenyl phosphonium chloride, CAS 1100-88-5, formula C25H22ClP, molecular weight 388.87 g/mol. It is also listed as benzyltriphenylphosphonium chloride and (phenylmethyl)triphenylphosphonium chloride. The salt has a benzyl group and three phenyl rings on phosphorus and is supplied as a crystalline powder, with the specification confirmed against your requirement on enquiry.",
      },
      {
        question: "How is BTPPC used in the Wittig reaction?",
        answer:
          "Treating BTPPC with a base removes a proton from its benzyl CH2 group, giving benzylidenetriphenylphosphorane. This ylide reacts with aldehydes and ketones to form a new carbon-carbon double bond, so aromatic aldehydes give stilbenes, with triphenylphosphine oxide as the by-product. Because the benzyl ylide is only partly stabilised, mixtures of E and Z isomers are common, and conditions are chosen to favour the isomer you need.",
      },
      {
        question: "What role does BTPPC play in fluoroelastomer curing?",
        answer:
          "In bisphenol-cured fluoroelastomers (FKM), BTPPC is the onium accelerator used alongside a bisphenol crosslinker, commonly bisphenol AF, and metal oxide or hydroxide activators such as magnesium oxide and calcium hydroxide. The phosphonium salt promotes the reaction that crosslinks the polymer chains. State the application when you enquire so the specification can be matched to curing rather than synthesis use.",
      },
      {
        question: "Is BTPPC also a phase transfer catalyst, and how does it compare with ammonium salts?",
        answer:
          "Yes. Like other quaternary phosphonium salts, BTPPC can carry anions between phases, and phosphonium salts are generally more thermally stable than ammonium ones. They are, however, less tolerant of strong base, and the benzyl group of BTPPC is readily deprotonated to the ylide. That makes it better suited to neutral or mildly basic conditions; our phase transfer catalyst selection guide explains the trade-off.",
      },
    ],
  },
  "butyl-triphenyl-phosphonium-chloride": {
    faqs: [
      {
        question: "What is butyl triphenyl phosphonium chloride, and what is its CAS number?",
        answer:
          "Butyl triphenyl phosphonium chloride, also called n-butyltriphenylphosphonium chloride, has CAS 13371-17-0, formula C22H24ClP and molecular weight 354.86 g/mol. It is a quaternary phosphonium salt with a straight-chain butyl group and three phenyl rings on phosphorus, supplied as a crystalline powder with the specification confirmed against your requirement on enquiry. COA and SDS are available on request for a specific enquiry.",
      },
      {
        question: "What does butyl triphenyl phosphonium chloride do in a Wittig reaction?",
        answer:
          "Deprotonation with a strong base such as n-butyllithium, sodium hydride or potassium tert-butoxide gives the butylidene ylide, Ph3P=CHCH2CH2CH3. This converts an aldehyde, RCHO, into the alkene RCH=CHCH2CH2CH3, adding four carbons to the chain. As a non-stabilised ylide it generally favours the Z-alkene with aldehydes, especially under salt-free conditions.",
      },
      {
        question: "How do I choose between methyl, ethyl, butyl and benzyl triphenyl phosphonium salts?",
        answer:
          "The group on phosphorus becomes the new alkene fragment. The methyl salt gives a terminal =CH2, the ethyl salt =CHCH3, the butyl salt =CHC3H7 and the benzyl salt =CHC6H5, so the choice follows the target structure. All four are in our catalogue, along with methoxymethyl triphenyl phosphonium chloride for one-carbon aldehyde homologation.",
      },
      {
        question: "How should butyl triphenyl phosphonium chloride be stored?",
        answer:
          "Keep it tightly closed in a cool, dry place and reseal containers promptly after opening. Moisture matters because ylide generation with strong bases such as n-butyllithium or sodium hydride needs a dry salt and a dry solvent; water destroys the base and lowers the yield. Refer to the SDS, available on request.",
      },
    ],
  },
  "ethyl-triphenyl-phosphonium-bromide": {
    faqs: [
      {
        question: "What is ETPPB, and what is its CAS number?",
        answer:
          "ETPPB is ethyl triphenyl phosphonium bromide, CAS 1530-32-1, formula C20H20BrP, molecular weight 371.25 g/mol, with a melting range of about 203–208 °C. It is a white to off-white crystalline powder, typically offered at 99%+, with the final specification confirmed against your requirement on enquiry. COA and SDS are available on request for a specific enquiry.",
      },
      {
        question: "What is ETPPB used for in Wittig chemistry?",
        answer:
          "With a strong base, ETPPB forms the ethylidene ylide, Ph3P=CHCH3, which converts aldehydes into alkenes ending in a CH=CHCH3 (propenyl) group and ketones into trisubstituted alkenes. It is a common way to install an ethylidene unit in pharmaceutical and fine chemical synthesis. As a non-stabilised ylide, it generally gives mainly the Z-isomer with aldehydes.",
      },
      {
        question: "How is ETPPB used in epoxy resins and coatings?",
        answer:
          "Phosphonium salts catalyse the reaction of epoxide groups with phenols and carboxylic acids. ETPPB is used in this way as an accelerator or curing catalyst in epoxy resins and powder coatings, and phosphonium halides are also used to catalyse the advancement of liquid epoxy resin with bisphenol A into higher molecular weight solid resins. State the resin system and any moisture limit when you enquire.",
      },
      {
        question: "How should ETPPB be stored?",
        answer:
          "ETPPB is hygroscopic. Store it in tightly sealed containers in a cool, dry place, under an inert atmosphere where possible, and reseal promptly after sampling, particularly if the material is destined for moisture-sensitive ylide generation with strong bases. Refer to the SDS, available on request.",
      },
    ],
  },
  "ethyl-triphenyl-phosphonium-iodide": {
    faqs: [
      {
        question: "What is ETPPI, and what is its CAS number?",
        answer:
          "Ethyl triphenyl phosphonium iodide (ETPPI) has CAS 4736-60-1, formula C20H20IP and molecular weight 418.25 g/mol, and melts at about 161–166 °C. Also listed as ethyltriphenylphosphonium iodide, it is a white to off-white crystalline powder, typically offered at 99%+, with the final specification confirmed against your requirement on enquiry.",
      },
      {
        question: "What is ETPPI used for in resin curing?",
        answer:
          "ETPPI is used as a catalyst and promoter in the curing and advancement of epoxy and phenolic resins, where it accelerates the reaction of epoxide groups with phenolic hydroxyl groups. Phosphonium iodides have a long history as advancement catalysts for building solid epoxy resins from liquid resin and bisphenol A. ETPPI is also used in Wittig olefination and as a phase transfer catalyst.",
      },
      {
        question: "What is the difference between ETPPI and ETPPB?",
        answer:
          "Both contain the same ethyltriphenylphosphonium cation, so they give the same ylide in Wittig reactions. They differ in the anion: ETPPI is the iodide (418.25 g/mol, melting at about 161–166 °C) and ETPPB the bromide (371.25 g/mol, about 203–208 °C). The iodide is light-sensitive and needs light-resistant packing. Choose the salt your process or resin formulation was developed with, as the anion can affect catalytic behaviour.",
      },
      {
        question: "How should ETPPI be stored?",
        answer:
          "ETPPI is sensitive to both light and moisture, and on prolonged exposure iodide salts can discolour as traces of iodine are released. Keep it in sealed, light-resistant containers in a cool, dry place and limit the time containers stay open. Refer to the SDS, available on request.",
      },
    ],
  },
  "methyl-triphenyl-phosphonium-bromide": {
    faqs: [
      {
        question: "What is MTPPB, and what is its CAS number?",
        answer:
          "Methyl triphenyl phosphonium bromide (MTPPB) has CAS 1779-49-3, formula C19H18BrP and molecular weight 357.22 g/mol, and melts at about 230–235 °C. It is a white to off-white crystalline powder, typically offered at 99%+, with the final specification confirmed against your requirement on enquiry. COA and SDS are available on request for a specific enquiry.",
      },
      {
        question: "How is MTPPB used for Wittig methylenation?",
        answer:
          "A strong base, commonly n-butyllithium, potassium tert-butoxide or sodium hydride, deprotonates MTPPB to methylenetriphenylphosphorane, Ph3P=CH2, which is usually generated in situ in a dry ether solvent such as THF. The ylide replaces the oxygen of an aldehyde or ketone with a CH2 group, giving a terminal alkene and triphenylphosphine oxide. It is widely used on ketones as well as aldehydes.",
      },
      {
        question: "How does MTPPB compare with ethyl triphenyl phosphonium bromide?",
        answer:
          "Both are non-stabilised Wittig salts used with strong bases, but they add different fragments. MTPPB adds a terminal =CH2, so the new double bond cannot form E and Z isomers. Ethyl triphenyl phosphonium bromide adds =CHCH3, so its products can form both isomers, usually mainly Z with aldehydes. Choose MTPPB when the target is a terminal alkene or exocyclic methylene group.",
      },
      {
        question: "How should MTPPB be stored?",
        answer:
          "MTPPB is moderately hygroscopic and sensitive to humidity. Because its main use, ylide generation with strong bases, is water-sensitive, keep it in tightly closed containers in a dry, ventilated area and reseal after use; damp salt consumes base and lowers yields. Refer to the SDS, available on request.",
      },
    ],
  },
  "methoxymethyl-triphenyl-phosphonium-chloride": {
    faqs: [
      {
        question: "What is methoxymethyl triphenyl phosphonium chloride, and what is its CAS number?",
        answer:
          "(Methoxymethyl)triphenylphosphonium chloride has CAS 4009-98-7, formula C20H20ClOP and molecular weight 342.80 g/mol, and melts with decomposition at about 185–195 °C. Abbreviations in use include MMPPC and MTPC. It is a white to pale yellow crystalline powder, typically offered at 98%+, with the final specification confirmed against your requirement on enquiry.",
      },
      {
        question: "How does the one-carbon homologation work?",
        answer:
          "A base such as potassium tert-butoxide, sodium hexamethyldisilazide or n-butyllithium converts the salt into the methoxymethylene ylide, Ph3P=CHOCH3, which is usually generated in situ and used directly. Reaction with an aldehyde or ketone gives a methyl enol ether, R2C=CHOCH3, and mild aqueous acid then hydrolyses it to R2CHCHO, an aldehyde with one more carbon atom than the starting carbonyl compound.",
      },
      {
        question: "How does it differ from methyl triphenyl phosphonium bromide?",
        answer:
          "Both add one carbon atom to a carbonyl compound, but the products differ. Methyl triphenyl phosphonium bromide gives a terminal alkene, replacing C=O with C=CH2. The methoxymethyl salt gives an enol ether that is hydrolysed to an aldehyde, so the carbonyl function is kept and moved one carbon further out. Choose the methoxymethyl salt when the target is a homologated aldehyde.",
      },
      {
        question: "How should methoxymethyl triphenyl phosphonium chloride be stored?",
        answer:
          "It is hygroscopic and can decompose with excess moisture or heat, so keep it tightly closed in a cool, dry place and avoid leaving containers open. The ylide made from it is also moisture-sensitive, so dry material and dry solvents give the most consistent results. Refer to the SDS, available on request.",
      },
    ],
  },
  "tetrabutyl-ammonium-bromide": {
    faqs: [
      {
        question: "TEBAC or TBAB: which phase transfer catalyst should I choose?",
        answer:
          "TEBAC (benzyl triethyl ammonium chloride, 13 carbons) is relatively hydrophilic and suits reactions with concentrated aqueous sodium hydroxide, such as dichlorocarbene chemistry. TBAB (tetrabutyl ammonium bromide, 16 carbons) is more lipophilic and is the general-purpose choice for alkylation and substitution. For a new reaction, trial both; the PTC selection guide compares them in detail.",
      },
      {
        question: "Is TBAB tetrabutylammonium bromide or tetrabutylammonium tribromide?",
        answer:
          "TBAB is tetrabutylammonium bromide, (C4H9)4N+ Br-, CAS 1643-19-2, formula C16H36BrN, molecular weight 322.37 g/mol. It is not tetrabutylammonium tribromide (TBATB, CAS 38932-80-8), which carries a Br3- anion and is used as a brominating agent. The two have different CAS numbers, formulas and uses, so check the CAS number on any specification or purchase order.",
      },
      {
        question: "What reactions is TBAB typically used for?",
        answer:
          "TBAB is a general-purpose phase transfer catalyst for O-, N- and C-alkylations, cyanide and azide displacements, esterifications, and oxidations with aqueous oxidants such as hypochlorite. It is also a common additive in palladium-catalysed Heck couplings and, melting at about 103–106 °C, can serve as a molten salt reaction medium. Our guide \"Phase transfer catalysts: choosing between TEBAC, TBAB and phosphonium salts\" explains where it fits.",
      },
      {
        question: "When should I use TBAI instead of TBAB?",
        answer:
          "Both share the tetrabutylammonium cation. Tetrabutylammonium iodide (TBAI, CAS 311-28-4) is chosen when an alkyl chloride or bromide reacts slowly, because its iodide converts the substrate into a more reactive alkyl iodide in situ. TBAB is the usual general-purpose choice: iodide pairs strongly with the cation, so large amounts of it can slow the transfer of other anions.",
      },
      {
        question: "How should TBAB be stored, and what does it dissolve in?",
        answer:
          "TBAB is hygroscopic and can deliquesce in humid air, so keep it in tightly closed containers in a cool, dry area and reseal after use. It dissolves readily in water and in polar organic solvents such as alcohols and dichloromethane. It is typically offered at 99%+ as a crystalline powder, with the final specification confirmed against your requirement on enquiry. Refer to the SDS, available on request.",
      },
    ],
  },
  "tetrabutyl-ammonium-fluoride": {
    faqs: [
      {
        question: "What forms of TBAF are available, and which CAS number applies?",
        answer:
          "CAS 429-41-4 refers to tetrabutylammonium fluoride itself, C16H36FN, 261.46 g/mol. Truly anhydrous TBAF is difficult to isolate, so it is normally handled as the trihydrate, a crystalline solid registered under CAS 87749-50-6, or as a solution, typically about 1 M in THF. It is typically offered at 98%+ as a crystalline solid, with the final specification, including the form you need, confirmed against your requirement on enquiry.",
      },
      {
        question: "How is TBAF used to remove silyl protecting groups?",
        answer:
          "Fluoride attacks silicon and forms a very strong silicon-fluorine bond, cleaving silyl ethers such as TMS, TBS (TBDMS), TIPS and TBDPS to release the free alcohol, usually in THF at or below room temperature. Because TBAF is basic, base-sensitive substrates can suffer side reactions, and buffering with acetic acid is a common remedy. Bulkier silyl groups generally need longer reaction times or warmer conditions.",
      },
      {
        question: "What else is TBAF used for?",
        answer:
          "Beyond deprotection, TBAF is a soluble source of nucleophilic fluoride for fluorination, for example displacing sulphonates or halides, and its fluoride activates organosilanes in Hiyama cross-couplings. It also acts as a mild base for condensations and Michael-type additions, and is used as a phase transfer catalyst and in polymer chemistry. Water content strongly affects fluoride reactivity, so specify the form and water limit you need.",
      },
      {
        question: "How should TBAF be stored?",
        answer:
          "TBAF is extremely hygroscopic, and absorbed water reduces the reactivity of its fluoride ion. Store it tightly closed in a cool, dry place; on heating, especially when dry, it can decompose to tributylamine and butene. Solutions in THF also carry the solvent's flammability and peroxide-forming hazards, and contact with skin and eyes must be avoided. Refer to the SDS, available on request.",
      },
    ],
  },
  "tetrabutyl-ammonium-hydrogen-sulphate": {
    faqs: [
      {
        question: "What is TBAHS, and what is its CAS number?",
        answer:
          "Tetrabutyl ammonium hydrogen sulphate (TBAHS) has CAS 32503-27-8, formula C16H37NO4S, molecular weight 339.54 g/mol and a melting range of about 169–173 °C. It is also called tetrabutylammonium bisulfate or tetrabutylammonium hydrogen sulfate. It is a white crystalline powder, typically offered at 99%+, with the final specification confirmed against your requirement on enquiry.",
      },
      {
        question: "When is TBAHS chosen over TBAB?",
        answer:
          "TBAHS is used when a halide counter-ion could interfere, for example by competing with the anion you want to transfer or by being oxidised. Under basic conditions its hydrogen sulphate is neutralised to sulphate, which is strongly hydrophilic and stays in the water, leaving the tetrabutylammonium cation free to pair with the reacting anion. Our phase transfer catalyst selection guide covers counter-ion choice in more detail.",
      },
      {
        question: "How is TBAHS used in HPLC?",
        answer:
          "In reversed-phase HPLC, TBAHS is added to the mobile phase as an ion-pairing reagent. The tetrabutylammonium ion pairs with acidic or anionic analytes, such as carboxylates and sulphonates, increasing their retention on C18 and similar columns. Chromatography users should state any purity or UV-absorbance requirement in their enquiry, since synthesis and analytical uses call for different specifications.",
      },
      {
        question: "How should TBAHS be stored?",
        answer:
          "TBAHS is hygroscopic and gives strongly acidic solutions in water, around pH 1–2. Keep it in tightly sealed containers away from atmospheric moisture, and treat its solutions as acidic when choosing equipment and protective gear. Refer to the SDS, available on request.",
      },
    ],
  },
  "tetrabutyl-ammonium-iodide": {
    faqs: [
      {
        question: "What is TBAI, and what is its CAS number?",
        answer:
          "Tetrabutyl ammonium iodide (TBAI) has CAS 311-28-4, formula C16H36IN, molecular weight 369.37 g/mol and a melting range of about 144–147 °C. Also listed as tetra-n-butylammonium iodide, it is a white to light yellow crystalline powder, typically offered at 99%+, with the final specification confirmed against your requirement on enquiry. COA and SDS are available on request for a specific enquiry.",
      },
      {
        question: "Why is TBAI added in catalytic amounts to alkylation reactions?",
        answer:
          "Its iodide exchanges with a less reactive alkyl chloride or bromide to form an alkyl iodide in situ, which then reacts faster with the nucleophile, releasing iodide to repeat the cycle. A familiar example is adding catalytic TBAI to benzylations of alcohols with benzyl bromide and sodium hydride. The tetrabutylammonium cation also helps carry anions between phases.",
      },
      {
        question: "How does TBAI compare with TBAB?",
        answer:
          "The cation is the same; only the anion differs. TBAB is the general-purpose phase transfer catalyst, while TBAI earns its place when halide exchange to a more reactive alkyl iodide will speed the reaction. Because iodide binds tightly to the tetrabutylammonium ion, TBAI is mostly used at catalytic levels rather than as the main phase transfer agent. Our phase transfer catalyst selection guide compares the counter-ions.",
      },
      {
        question: "How should TBAI be stored?",
        answer:
          "TBAI is sensitive to light and moisture. With prolonged exposure to air and light it can turn yellow as traces of iodine form, so store it in opaque, airtight containers in a cool, dry place and keep exposure short during weighing. Refer to the SDS, available on request.",
      },
    ],
  },
  "tetraethyl-ammonium-bromide": {
    faqs: [
      {
        question: "What is TEAB, and what is its CAS number?",
        answer:
          "Tetraethyl ammonium bromide (TEAB) has CAS 71-91-0, formula C8H20BrN and molecular weight 210.16 g/mol, and decomposes at about 284–286 °C. It is the tetraethylammonium salt (C2H5)4N+ Br-, a white to off-white crystalline powder typically offered at 99%+, with the final specification confirmed against your requirement on enquiry. COA and SDS are available on request for a specific enquiry.",
      },
      {
        question: "Is TEAB the same as the TEAB buffer used in proteomics?",
        answer:
          "No. In proteomics and oligonucleotide work, \"TEAB\" usually means triethylammonium bicarbonate, a volatile buffer prepared from triethylamine and carbon dioxide. This product is tetraethylammonium bromide, CAS 71-91-0, a quaternary ammonium salt used as a phase transfer catalyst and electrolyte. Quote the full name or CAS number when ordering to avoid confusion.",
      },
      {
        question: "How does TEAB compare with TBAB as a phase transfer catalyst?",
        answer:
          "With eight carbons on its cation, TEAB is far more water-soluble and less lipophilic than TBAB, which has sixteen. It is therefore less effective at carrying anions into non-polar organic solvents, but useful in more polar systems, as a water-soluble source of tetraethylammonium ions and as a supporting electrolyte in electrochemistry. For most general biphasic work TBAB is the more usual choice; see our phase transfer catalyst selection guide.",
      },
      {
        question: "How should TEAB be stored?",
        answer:
          "TEAB is hygroscopic and decomposes when heated close to its melting point, so keep it in tightly closed containers in a dry, ventilated area and avoid high-temperature drying. Weigh it out promptly, since absorbed water changes the effective amount of salt per gram. Refer to the SDS, available on request.",
      },
    ],
  },
  "tetraethyl-ammonium-tetrafluoroborate": {
    faqs: [
      {
        question: "What is TEABF4, and what is its CAS number?",
        answer:
          "Tetraethyl ammonium tetrafluoroborate (TEABF4) has CAS 429-06-1, formula C8H20BF4N and molecular weight 217.06 g/mol. It is also called tetraethylammonium fluoborate. It is a white crystalline powder, typically offered at 99%+, with the final specification confirmed against your requirement on enquiry. COA and SDS are available on request for a specific enquiry.",
      },
      {
        question: "Why is TEABF4 used as a supercapacitor electrolyte?",
        answer:
          "Dissolved in acetonitrile or propylene carbonate, TEABF4 gives a conductive electrolyte that stays stable over a wide voltage window, because neither the tetraethylammonium cation nor the weakly coordinating tetrafluoroborate anion is easily oxidised or reduced. That combination has made it a standard salt for electric double-layer capacitors, and it is also used as a supporting electrolyte in electrosynthesis and voltammetry.",
      },
      {
        question: "What should I specify for electrochemical-grade TEABF4?",
        answer:
          "State the maximum water content, usually in ppm, and limits for halides such as chloride and bromide, along with the assay and pack type. Water narrows the usable voltage window and can slowly hydrolyse the tetrafluoroborate anion, while halide traces can be oxidised and corrode current collectors. Keep containers sealed and dry until use. Refer to the SDS, available on request.",
      },
      {
        question: "How does TEABF4 differ from tetraethyl ammonium bromide?",
        answer:
          "They share the tetraethylammonium cation but differ in anion. Bromide is oxidised at relatively modest positive potentials, which limits tetraethyl ammonium bromide in high-voltage electrochemistry, whereas tetrafluoroborate resists oxidation and suits supercapacitor and non-aqueous electrolyte work. The bromide salt is more often used as a phase transfer catalyst and water-soluble source of tetraethylammonium ions. Both are in our catalogue.",
      },
    ],
  },
}
