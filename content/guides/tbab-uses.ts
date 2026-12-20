import type { Guide } from "@/lib/content/guides"

/**
 * DRAFT. Not on the site until published with: npm run blog:publish -- tbab-uses
 * Rules: blog/site-profile.md and .claude/commands/blog-post.md. Check with: npm run blog:check -- blog/drafts/2026-12-06-tbab-uses.ts
 */
const guide: Guide = {
  slug: "tbab-uses",
  /** H1. Contains the primary keyword. */
  title: "TBAB uses: what tetrabutylammonium bromide does in synthesis and industry",
  /** Title tag, max 60 characters, primary keyword near the start. */
  seoTitle: "TBAB Uses: Tetrabutylammonium Bromide in Synthesis",
  /** The main query answered directly in 40–60 words. */
  quickAnswer: {
    question: "What is TBAB used for?",
    answer:
      "TBAB (tetrabutylammonium bromide, CAS 1643-19-2) is used mainly as a phase transfer catalyst for alkylation, substitution and oxidation reactions. TBAB is also an additive in palladium-catalysed Heck couplings and a molten-salt reaction medium. It catalyses the conversion of CO2 and epoxides into cyclic carbonates, and forms semiclathrate hydrates for cold storage.",
  },
  /** Meta description, 140–155 characters. */
  description:
    "TBAB uses explained: phase transfer catalysis, Heck couplings, molten salts, CO2 to cyclic carbonates and hydrates, with the specification each use needs.",
  datePublished: "2026-12-06",
  dateModified: "2026-12-06",
  author: "vidhan-shah",
  readingMinutes: 9,
  audience:
    "Process chemists, R&D teams and procurement managers at pharmaceutical, agrochemical and fine-chemical companies, in India and overseas, who buy TBAB or are deciding whether TBAB fits a process.",
  sections: [
    {
      heading: "Key takeaways",
      paragraphs: [],
      list: [
        "The main TBAB use is phase transfer catalysis. TBAB carries anions such as hydroxide, cyanide or phenoxide into an organic phase, so alkylation and substitution reactions run under mild conditions.",
        "TBAB also serves as a Heck coupling additive, a molten-salt solvent, a catalyst for CO2–epoxide cycloaddition and a hydrate former for cold storage.",
        "Each use stresses a different part of the specification: moisture for water-sensitive reactions, assay and its method for pharmaceutical work, and solution clarity for hydrate systems.",
        "TBAI, TBAHS and TEBAC replace TBAB when an iodide co-catalyst, a halide-free anion or a more water-soluble catalyst suits the reaction better.",
      ],
    },
    {
      heading: "Why is TBAB useful in so many processes?",
      paragraphs: [
        "TBAB is useful because one salt combines an organic-soluble cation with a simple, reactive bromide anion. Tetrabutylammonium bromide is a quaternary ammonium salt: a nitrogen atom carrying four butyl groups, paired with a bromide anion. TBAB is a white, hygroscopic crystalline solid. It is very soluble in water and also dissolves in organic solvents such as ethanol and dichloromethane. In some catalogues \"TBAB\" also means borane tert-butylamine complex, a reducing agent, so quote the CAS number 1643-19-2 in every enquiry.",
        "That combination of a bulky organic cation and a simple halide anion explains almost every TBAB use. The cation is soluble enough in organic solvents to carry an anion across a phase boundary, yet stays water-soluble enough to be washed out afterwards. The table later in this guide maps each use to the specification a buyer should ask for.",
        "To test TBAB in your own process, you can request a quote, COA or sample at sheetalaromatics.com/request-a-quote.",
      ],
    },
    {
      heading: "How does TBAB work as a phase transfer catalyst?",
      paragraphs: [
        "As a phase transfer catalyst, TBAB pairs with a reactive anion in the water phase or on a solid surface. It then carries that anion into the organic phase. There the anion reacts with the organic substrate, and the tetrabutylammonium cation returns to collect another anion. A few mole per cent of TBAB can therefore drive a reaction between two reagents that would otherwise barely meet.",
        "Phase transfer catalysis (PTC) with TBAB is common in pharmaceutical, agrochemical and fine-chemical synthesis. It lets plants use cheap inorganic bases, such as sodium hydroxide or potassium carbonate, instead of expensive anhydrous reagents and dry solvents. Typical TBAB reactions include:",
      ],
      list: [
        "O-alkylation of phenols and alcohols to make ethers",
        "N-alkylation of amides, imides, indoles and other nitrogen heterocycles",
        "C-alkylation of active methylene compounds, such as malonates and arylacetonitriles",
        "Nucleophilic substitution with cyanide, azide, thiolate or carboxylate anions",
        "Oxidations with aqueous oxidants, such as hypochlorite or permanganate, carried into the organic phase",
      ],
    },
    {
      heading: "Why is TBAB added to Heck and other palladium couplings?",
      paragraphs: [
        "TBAB is added to palladium-catalysed Heck reactions because tetraalkylammonium salts let the coupling run faster and at lower temperature. This approach is known as the Jeffery conditions: in 1984, T. Jeffery reported palladium-catalysed vinylation of organic halides under solid–liquid phase transfer conditions, at or near room temperature (Chemical Communications, 1984). Jeffery's work used a tetraalkylammonium chloride, and TBAB is used in the same way. The halide is thought to coordinate to palladium and stabilise the active catalyst.",
        "Molten TBAB has also served as the reaction solvent itself, for example in Heck reactions catalysed by palladium nanoparticles. For buyers, the practical point is that a coupling process using TBAB as a solvent consumes far more of it than a phase transfer reaction. Bulk supply, consistent assay and a stated moisture limit therefore matter more than they would for a small catalytic charge.",
      ],
    },
    {
      heading: "Is TBAB an ionic liquid?",
      paragraphs: [
        "TBAB is not an ionic liquid at room temperature, but molten TBAB behaves as one. Ionic liquids are commonly defined as salts that melt below 100 °C. TBAB melts at just over 100 °C (103–106 °C for the catalogue grade), and its melting point falls when other reagents are present. A 2020 review in Molecules (Banik and co-workers) treats molten TBAB as an ionic liquid. Molten TBAB is a polar, non-volatile reaction medium.",
        "TBAB is also a common hydrogen-bond acceptor in deep eutectic solvents. A deep eutectic solvent is a mixture of a hydrogen-bond acceptor, such as a quaternary ammonium salt, and a hydrogen-bond donor, which melts far below either component. TBAB mixed with a hydrogen-bond donor, such as ethylene glycol or glycerol, gives a liquid that has been studied for extraction and reaction work.",
      ],
    },
    {
      heading: "How is TBAB used to make cyclic carbonates from CO2?",
      paragraphs: [
        "TBAB catalyses the reaction of carbon dioxide with epoxides to form cyclic carbonates, such as ethylene carbonate and propylene carbonate. The bromide anion opens the epoxide ring, the resulting alkoxide captures CO2, and ring closure releases the carbonate and regenerates bromide. TBAB is often paired with a co-catalyst, such as an aluminium(III) complex, so the reaction runs with CO2 at atmospheric pressure (Supasitmongkol and Styring, Catalysis Science & Technology, 2014).",
        "Cyclic carbonates are used as polar solvents, as electrolyte solvents in lithium-ion batteries and as intermediates for polycarbonates and polyurethanes. The route uses CO2 as a feedstock, and TBAB is one of the simplest catalysts studied for it. Excess water can hydrolyse the epoxide to a diol, so a moisture limit is worth specifying.",
      ],
    },
    {
      heading: "What are TBAB semiclathrate hydrates used for?",
      paragraphs: [
        "TBAB semiclathrate hydrates are used for cold-energy storage and are studied for gas separation. When an aqueous TBAB solution is cooled, water molecules form a cage-like crystal around the tetrabutylammonium cation, with the bromide built into the water framework. TBAB hydrates form at atmospheric pressure and melt above the freezing point of water, which suits cold storage for air conditioning.",
        "Because the hydrate crystals have empty cages, TBAB hydrates can also trap small gas molecules such as CO2. A 2023 review by Gu and Lu covers TBAB semiclathrates for capturing CO2 from flue gas, fuel gas and biogas. For a buyer, a hydrate application differs from synthesis. TBAB is used in water at a high concentration, so insoluble matter and solution clarity matter more than in a reaction.",
      ],
    },
    {
      heading: "Which specification matters for each TBAB use?",
      paragraphs: [
        "The specification that matters depends on what TBAB is doing in the process. The table below is general guidance for writing an enquiry, not a product specification. Confirm the final limits with your own process trials.",
      ],
      table: {
        caption: "TBAB uses, the role TBAB plays and what to specify when you buy",
        columns: ["Use", "Role of TBAB", "What to specify", "Consider instead"],
        rows: [
          [
            "Liquid–liquid phase transfer catalysis (aqueous NaOH, K2CO3)",
            "Catalyst, usually a few mole per cent",
            "Assay and assay method; appearance; odour, because tributylamine indicates degradation",
            "TEBAC for very concentrated aqueous alkali",
          ],
          [
            "Solid–liquid phase transfer catalysis, water-sensitive substrates",
            "Catalyst",
            "Moisture limit by Karl Fischer titration; assay; packing that keeps moisture out",
            "TBAHS where bromide would interfere",
          ],
          [
            "Alkylation with alkyl chlorides",
            "Catalyst",
            "Assay; moisture",
            "TBAI as co-catalyst, converting the chloride to a more reactive iodide",
          ],
          [
            "Heck, Suzuki and other palladium couplings",
            "Additive or molten-salt medium, often in larger amounts",
            "Assay; moisture; melting range for molten-salt use; bulk pack size",
            "Tetrabutylammonium chloride or acetate, where the literature method uses them",
          ],
          [
            "CO2 and epoxide to cyclic carbonate",
            "Nucleophilic catalyst",
            "Low moisture, to limit diol by-product; assay",
            "Other quaternary halides tested in trials",
          ],
          [
            "Semiclathrate hydrate for cold storage or gas separation",
            "Hydrate former in aqueous solution",
            "Assay; water-insoluble matter; clarity and colour of solution",
            "Other tetrabutylammonium salts, which form hydrates with different melting points",
          ],
          [
            "Pharmaceutical intermediate synthesis",
            "Catalyst, removed in workup",
            "Assay and method; moisture; residual tributylamine; full COA for each batch",
            "Depends on the route; screen TBAB with TEBAC and TBAHS",
          ],
        ],
      },
    },
    {
      heading: "When should you choose TBAI, TBAHS or TEBAC instead of TBAB?",
      paragraphs: [
        "Choose TBAI for alkyl chlorides, TBAHS when bromide interferes and TEBAC for concentrated sodium hydroxide; otherwise TBAB is the default. Use this short decision guide when TBAB does not give the rate, selectivity or purity you need.",
      ],
      list: [
        "Choose TBAI (tetrabutylammonium iodide) when the electrophile is an alkyl chloride or a sluggish bromide. The iodide anion converts the substrate in situ into a more reactive alkyl iodide.",
        "Choose TBAHS (tetrabutylammonium hydrogen sulphate) when bromide would interfere with the chemistry or contaminate the product. TBAHS is also a common ion-pair reagent in reversed-phase HPLC.",
        "Choose TEBAC (benzyl triethyl ammonium chloride) for reactions in concentrated aqueous sodium hydroxide, such as dichlorocarbene additions. TEBAC is less lipophilic than TBAB.",
        "Stay with TBAB for general alkylation and substitution, and wherever a published method already names it.",
      ],
    },
    {
      heading: "How should TBAB be stored and handled?",
      paragraphs: [
        "TBAB should be stored in tightly closed containers in a cool, dry place, because TBAB is hygroscopic and absorbs moisture from humid air. Water uptake lowers the effective assay and can affect water-sensitive reactions. Reseal opened bags or drums promptly, and check the moisture of older stock before using it in a sensitive process.",
        "PubChem shows no harmonised EU classification for TBAB; its hazard data are self-classifications that companies notified to the European Chemicals Agency (ECHA). In the PubChem summary of 511 reports (viewed December 2026), 84.7% notify skin irritation (H315), 86.3% eye irritation (H319), 43.2% harmful if swallowed (H302) and 42.1% respiratory irritation (H335). Smaller shares notify aquatic hazards (H411 or H412) or suspected reproductive toxicity (H361). Gloves, safety glasses and dust control are normal precautions. Always follow the supplier's safety data sheet for the specific grade you buy.",
        "In hot, concentrated alkali, tetrabutylammonium salts slowly break down by Hofmann elimination to tributylamine and butene. A fishy, amine odour in a reaction or an old drum is a sign of this degradation. Keeping reaction temperatures moderate, and adding the catalyst late where the process allows, limits the loss.",
      ],
    },
    {
      heading: "Sourcing TBAB from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics is a supplier and exporter of aromatic and specialty chemicals in Ahmedabad, India, operating since 2005. It supplies Tetrabutyl Ammonium Bromide (TBAB, CAS 1643-19-2) as a white crystalline powder, typically 99%+. The catalogue also lists Tetrabutyl Ammonium Iodide (TBAI, CAS 311-28-4), Tetrabutyl Ammonium Hydrogen Sulphate (TBAHS, CAS 32503-27-8) and Benzyl Triethyl Ammonium Chloride (TEBAC, CAS 56-37-1).",
        "Each enquiry is quoted against your own specification. Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms, with the COA, SDS, certificate of origin and shipping documents. Custom packaging and private labelling are available, and sample terms are confirmed for each enquiry.",
        "To get a quotation without extra rounds of questions, send the following in your enquiry:",
      ],
      list: [
        "The use: phase transfer catalysis, coupling additive, molten-salt medium, CO2 cycloaddition or hydrate",
        "Assay and the assay method you accept, plus any moisture limit by Karl Fischer titration",
        "Any other limits your process needs, such as residual tributylamine or insoluble matter",
        "Quantity per shipment, pack size and whether the order is a trial lot or regular supply",
        "Destination port and preferred Incoterm",
        "Request a quote, COA or sample at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: [
    "tetrabutyl-ammonium-bromide",
    "tetrabutyl-ammonium-iodide",
    "tetrabutyl-ammonium-hydrogen-sulphate",
    "benzyl-triethyl-ammonium-chloride",
  ],
  relatedIndustries: ["chemical-synthesis", "pharmaceutical", "industrial"],
  relatedCategories: ["phase-transfer-catalysts"],
  sources: [
    { label: "PubChem, US National Library of Medicine: tetrabutylammonium bromide (CID 74236)", href: "https://pubchem.ncbi.nlm.nih.gov/compound/74236" },
    { label: "Banik, Banerjee, Kaur and Saroch, Molecules (2020): Tetrabutylammonium Bromide (TBAB) Catalyzed Synthesis of Bioactive Heterocycles", href: "https://doi.org/10.3390/molecules25245918" },
    { label: "Jeffery, Journal of the Chemical Society, Chemical Communications (1984): Palladium-catalysed vinylation of organic halides under solid–liquid phase transfer conditions", href: "https://pubs.rsc.org/en/content/articlelanding/1984/c3/c39840001287" },
    { label: "Supasitmongkol and Styring, Catalysis Science & Technology (2014): A single centre aluminium(III) catalyst and TBAB as an ionic organo-catalyst for the homogeneous catalytic synthesis of styrene carbonate", href: "https://doi.org/10.1039/c3cy01015e" },
    { label: "Gu and Lu, Frontiers of Environmental Science & Engineering (2023): Semi-clathrate hydrate based carbon dioxide capture and separation techniques", href: "https://doi.org/10.1007/s11783-023-1744-7" },
  ],
  faqs: [
    {
      question: "Is TBAB soluble in water?",
      answer:
        "Yes. Tetrabutylammonium bromide is very soluble in water and also dissolves in organic solvents such as ethanol and dichloromethane. This dual solubility is why TBAB works as a phase transfer catalyst. It is also why most of the TBAB in a reaction can be removed with aqueous washes.",
    },
    {
      question: "Is TBAB hazardous?",
      answer:
        "Company notifications to the European Chemicals Agency, summarised in PubChem, mostly classify TBAB as a skin and eye irritant, and many also as harmful if swallowed. Handle TBAB with gloves, eye protection and dust control. The safety data sheet supplied with each batch gives the classification, first-aid and transport information for that grade.",
    },
    {
      question: "What is the difference between TBAB and TBAI?",
      answer:
        "Both are tetrabutylammonium salts, so their cations behave the same way. TBAB carries a bromide anion and is the general-purpose phase transfer catalyst. TBAI carries an iodide anion, which turns alkyl chlorides and bromides into more reactive alkyl iodides in situ. TBAI is therefore chosen as a co-catalyst for sluggish alkylations.",
    },
    {
      question: "How much TBAB is used in a phase transfer reaction?",
      answer:
        "TBAB is usually charged at catalytic levels, commonly a few mole per cent of the substrate. The right amount depends on the reaction and is set by trials. Coupling reactions and molten-salt processes can use TBAB in much larger, stoichiometric or solvent quantities. Plan purchase volumes from the use, not from the catalyst label.",
    },
    {
      question: "What documents come with an export shipment of TBAB?",
      answer:
        "An export shipment of TBAB from Sheetal Aromatics comes with a certificate of analysis (COA) and a safety data sheet (SDS). It also carries a certificate of origin and the shipping documents for the agreed Incoterm. Ask for a COA from a recent batch with your quotation, so you can compare the assay method and limits before ordering.",
    },
  ],
}

export default guide
