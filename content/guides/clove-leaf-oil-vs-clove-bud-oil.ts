import type { Guide } from "@/lib/content/guides"

const guide: Guide = {
  slug: "clove-leaf-oil-vs-clove-bud-oil",
  /** H1. Contains the primary keyword. */
  title: "Clove leaf oil vs clove bud oil (and stem oil): how to choose and specify clove oil for bulk buying",
  /** Title tag, max 60 characters, primary keyword near the start. */
  seoTitle: "Clove Leaf Oil vs Clove Bud Oil: Specs for Bulk Buyers",
  /** The main query answered directly in 40–60 words. */
  quickAnswer: {
    question: "What is the difference between clove leaf oil and clove bud oil?",
    answer:
      "Clove bud oil comes from the dried flower buds, clove leaf oil from the leaves. Under the ISO standards, bud oil has 75–85% eugenol and 8–15% eugenyl acetate, linked in the trade with a rounder spice note. Leaf oil has 80–92% eugenol and little eugenyl acetate. Choose bud oil for flavour character and leaf oil for eugenol.",
  },
  /** Meta description, 140–155 characters. */
  description:
    "Clove leaf oil vs clove bud oil vs stem oil: ISO eugenol ranges, physical constants, crude or rectified, COA checks, and when to buy eugenol instead.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  author: "vidhan-shah",
  readingMinutes: 9,
  audience:
    "Buyers and technical staff at oral-care, flavour and fragrance companies, and importers and aroma-chemical users who buy clove oil or eugenol in bulk, mainly overseas.",
  sections: [
    {
      heading: "Key takeaways",
      paragraphs: [],
      list: [
        "Clove bud, leaf and stem oil all come from Syzygium aromaticum, but each has its own ISO standard: ISO 3142 (bud), ISO 3141 (leaf) and ISO 3143 (stem).",
        "Eugenyl acetate is the clearest marker. ISO 3142 sets 8–15% for bud oil, against 0.2–1% for leaf oil (ISO 3141) and 0.5–4% for stem oil (ISO 3143).",
        "Leaf and stem oils carry more eugenol than bud oil in the ISO profiles, so they are the usual choice where eugenol content matters more than a rounded spice note.",
        "Specify the plant part, the ISO standard or your own GC ranges, the physical constants and crude or rectified oil. \"Clove oil\" alone is not a specification.",
        "If you need one compound at a fixed assay, buy eugenol (CAS 97-53-0) instead of the oil, and check IFRA and EU allergen rules either way.",
      ],
    },
    {
      heading: "Clove leaf oil vs clove bud oil: what is the difference?",
      paragraphs: [
        "The difference between clove leaf oil and clove bud oil starts with the plant part. Clove bud oil is steam-distilled from the dried flower buds of the clove tree, as defined in ISO 3142:1997. Clove leaf oil is distilled from the leaves (ISO 3141:1997), and clove stem oil from the flower stalks (ISO 3143:1997).",
        "All three oils are led by eugenol, a phenol with the familiar clove odour. ISO describes the odour of each oil as spicy and characteristic of eugenol. What separates them is the balance of eugenol, eugenyl acetate and beta-caryophyllene, and that balance decides which oil fits which product.",
        "Buyers in the trade usually describe clove bud oil as the fuller, sweeter, rounder oil, and clove leaf oil as the sharper, more phenolic one. That is general trade practice, not a test result, so confirm the odour on a sample against your own standard.",
        "If you are comparing clove oil offers now, you can request a quote, COA or sample at sheetalaromatics.com/request-a-quote.",
      ],
    },
    {
      heading: "How do clove bud, leaf and stem oil compare in the ISO standards?",
      paragraphs: [
        "The three ISO standards give each clove oil its own chromatographic profile, set by gas chromatography (GC). The table below compares them side by side. All ranges are GC percentages as published in ISO 3142:1997, ISO 3141:1997 and ISO 3143:1997.",
        "Two points stand out. Clove bud oil is the only one with a high eugenyl acetate range. Clove leaf oil allows the widest beta-caryophyllene range, up to 17% under ISO 3141. Uses in the last row are general trade practice, not part of the standards.",
      ],
      table: {
        caption: "Clove bud, leaf and stem oil compared: ISO chromatographic profiles (GC, %) and typical uses",
        columns: ["Characteristic", "Clove bud oil", "Clove leaf oil", "Clove stem oil"],
        rows: [
          ["ISO standard", "ISO 3142:1997", "ISO 3141:1997", "ISO 3143:1997"],
          ["Plant part distilled", "Dried flower buds", "Leaves", "Flower stalks (stems)"],
          ["Eugenol", "75–85%", "80–92%", "83–92%"],
          ["Eugenyl acetate", "8–15%", "0.2–1%", "0.5–4%"],
          ["Beta-caryophyllene", "2–7%", "4–17%", "4–12%"],
          ["Colour (ISO)", "Yellow to clear brown", "Yellow to light brown", "Yellow to light brown"],
          [
            "Typical uses (trade practice)",
            "Flavours, oral-care flavours and fine fragrance where a rounded spice note matters",
            "Eugenol-led uses: oral-care, household and technical fragrance, and as a starting material for eugenol",
            "Similar to leaf oil where high eugenol is the priority",
          ],
        ],
      },
    },
    {
      heading: "Which physical constants should a clove oil specification include?",
      paragraphs: [
        "A clove oil specification should include relative density, refractive index, optical rotation (for bud and stem oil) and total phenols, next to the GC profile. These constants are quick to test on arrival and catch gross adulteration or mislabelling. The limits below are taken from the same three ISO standards.",
        "Solubility in ethanol is often added by buyers, but it is not a requirement in these three ISO editions. If you need it, state the ethanol strength and ratio in your own specification. Note also that total phenols are measured by volume (ISO 1272), while the GC profile reports peak area, so the two figures will not match.",
      ],
      table: {
        caption: "Physical and chemical constants for clove oils in ISO 3142, ISO 3141 and ISO 3143 (all 1997 editions)",
        columns: ["Constant", "Clove bud oil (ISO 3142)", "Clove leaf oil (ISO 3141)", "Clove stem oil (ISO 3143)"],
        rows: [
          ["Relative density at 20 °C/20 °C", "1.042–1.063", "1.039–1.049", "1.041–1.059"],
          ["Refractive index at 20 °C", "1.5280–1.5380", "1.5280–1.5350", "1.5310–1.5360"],
          ["Optical rotation at 20 °C", "−1.5° to 0°", "Not specified", "−1° to +1°"],
          [
            "Total phenolic compounds (V/V)",
            "85–93%",
            "82% min (78% min for oil of Indonesian origin)",
            "85–95%",
          ],
        ],
      },
    },
    {
      heading: "Crude or rectified clove leaf oil: which should you buy?",
      paragraphs: [
        "Buy rectified (redistilled) clove leaf oil when colour and a clean odour matter, and crude oil when the oil goes into further processing. Crude clove leaf oil is the oil as it comes from the field still. Rectified oil has been distilled again to improve its colour and odour.",
        "For eugenol isolation or technical fragrance, crude oil may be acceptable if its GC profile meets your ranges. For flavours, oral care and fine fragrance, most buyers specify rectified oil or bud oil. Whichever you choose, write \"crude\" or \"rectified\" on the purchase order, and set a colour limit if colour matters to you.",
      ],
    },
    {
      heading: "How do you read a clove oil COA and GC report?",
      paragraphs: [
        "Read a clove oil COA against your specification line by line, and ask for the GC chromatogram behind it. The COA gives the numbers; the chromatogram shows whether anything unexpected is present. Check these points on every lot:",
      ],
      list: [
        "Plant part: the COA must name bud, leaf or stem oil and the botanical name Syzygium aromaticum, not just \"clove oil\".",
        "Eugenol and eugenyl acetate: compare both with the ISO range for that plant part. High eugenyl acetate on a \"leaf oil\" COA, or very low eugenyl acetate on a \"bud oil\" COA, needs an explanation.",
        "Beta-caryophyllene: check it sits inside the range for the plant part named.",
        "Physical constants: relative density and refractive index should fall within the ISO or contract limits, measured at 20 °C.",
        "Method and batch: the COA should state the batch number, the test date and the GC method (area % or another basis).",
        "Unknown peaks: large unidentified peaks on the chromatogram are a reason to ask questions before you approve the lot.",
      ],
    },
    {
      heading: "Should you buy clove oil or eugenol?",
      paragraphs: [
        "Buy clove oil when you want a natural clove profile, and eugenol when you need a single compound at a fixed assay. Clove oil brings eugenol plus eugenyl acetate, beta-caryophyllene and minor constituents. Eugenol (CAS 97-53-0, formula C10H12O2) is the isolated compound, supplied at 99%+ in our catalogue.",
        "Eugenol suits formulas that need a consistent, defined material from lot to lot, and synthesis work that uses eugenol as a starting material. Clove oil suits flavours and fragrances where the natural complexity is the point. Some buyers who want a eugenol-led natural oil also compare cinnamon leaf oil, which is eugenol-led, while cinnamon bark oil is led by cinnamaldehyde.",
        "Do not confuse eugenol with methyl eugenol. Methyl eugenol is a different aroma chemical with a sweet, carnation-like character. It has its own entries in the IFRA Standards and in EU cosmetics rules, so check both before you use it.",
      ],
    },
    {
      heading: "What documents and regulatory checks apply to clove oil?",
      paragraphs: [
        "A clove oil or eugenol shipment should carry a COA for the lot, a safety data sheet (SDS) and a certificate of origin. Fragrance and cosmetic buyers usually also need an IFRA conformity statement and an allergen declaration. Ask for these with your enquiry, so they can be confirmed before you order.",
        "Eugenol is one of the fragrance allergens listed in Annex III of the EU Cosmetics Regulation (EC) No 1223/2009. Listed allergens must be named on the cosmetic label above set concentrations, as the European Commission explains. Regulation (EU) 2023/1545 extended this list; eugenol was already on it. Clove oils contribute eugenol, so they count towards this labelling.",
        "Eugenol is also the subject of an IFRA Standard, which limits its use by product category. The IFRA eugenol standard counts eugenol that comes from natural sources such as clove oils. Check the current entry in the IFRA Standards Library rather than relying on an old certificate.",
      ],
    },
    {
      heading: "Is clove oil a dangerous good for transport?",
      paragraphs: [
        "Clove oil transport classification is not uniform. Published safety data sheets for clove leaf oil differ: some show it as not regulated for transport, while others list UN 3082, environmentally hazardous substance, liquid, n.o.s. The answer depends on the oil's composition and the classifier's data.",
        "Treat Section 14 of the SDS for the lot you buy as the reference. Confirm the UN number, if any, and the packing group with your freight forwarder before booking. Then make sure the drum labels and the shipping documents match the SDS. The same check applies to eugenol.",
      ],
    },
    {
      heading: "Sourcing clove oil and eugenol from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics is a supplier and exporter of aromatic and specialty chemicals in Ahmedabad, India, operating since 2005. The firm is mainly a trader: it sources its range rather than manufacturing it, and exports to 5+ countries. Its registrations are GST No. 24ABEFS0254K1Z9 and IEC No. 0805014608.",
        "The catalogue lists Clove Oil (Syzygium aromaticum, bud, leaf or stem) as a natural essential oil, with the constituent profile confirmed per lot. It also lists Eugenol (CAS 97-53-0) at 99%+, a liquid, and Cinnamon Oil (bark or leaf). Each clove oil enquiry is quoted against the plant part and GC ranges you specify, or the ISO standard you name.",
        "Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms. Each carries a COA, SDS, certificate of origin and shipping documents. Custom packaging and private labelling are available, and sample terms are confirmed for each enquiry. To get a firm quotation in one round, send:",
      ],
      list: [
        "The product: clove bud, leaf or stem oil, or eugenol (CAS 97-53-0)",
        "Your specification: the ISO standard, or your eugenol, eugenyl acetate and beta-caryophyllene ranges by GC, plus density and refractive index",
        "Crude or rectified, and any colour limit",
        "Quantity, pack size, destination port and preferred Incoterm",
        "The end use and the documents you need, such as an IFRA statement or allergen declaration",
        "Request a quote, COA or sample at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: ["clove-oil", "eugenol", "cinnamon-oil", "methyl-eugenol"],
  relatedIndustries: ["fragrance-and-flavour", "food-and-beverage", "cosmetics-and-personal-care"],
  relatedCategories: ["essential-oils"],
  sources: [
    { label: "ISO 3142:1997, Oil of clove buds [Syzygium aromaticum (L.) Merr. et Perry]", href: "https://www.iso.org/standard/8312.html" },
    { label: "ISO 3141:1997, Oil of clove leaves [Syzygium aromaticum (L.) Merr. et Perry]", href: "https://www.iso.org/standard/8310.html" },
    { label: "ISO 3143:1997, Oil of clove stems [Syzygium aromaticum (L.) Merr. et Perry]", href: "https://www.iso.org/standard/8314.html" },
    { label: "PubChem, US National Library of Medicine: eugenol (CID 3314)", href: "https://pubchem.ncbi.nlm.nih.gov/compound/3314" },
    {
      label: "European Commission: fragrance allergens labelling in cosmetic products",
      href: "https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-products-specific-topics/fragrance-allergens-labelling_en",
    },
    { label: "EUR-Lex: Commission Regulation (EU) 2023/1545 on the labelling of fragrance allergens in cosmetic products", href: "https://eur-lex.europa.eu/eli/reg/2023/1545/oj" },
    { label: "IFRA Standards Library (International Fragrance Association)", href: "https://ifrafragrance.org/safe-use/library" },
  ],
  faqs: [
    {
      question: "Which clove oil has the most eugenol?",
      answer:
        "In the ISO profiles, clove stem oil (83–92%, ISO 3143) and clove leaf oil (80–92%, ISO 3141) allow more eugenol than clove bud oil (75–85%, ISO 3142). Actual lots vary, so set your eugenol range by GC in the specification and check it on each COA.",
    },
    {
      question: "Why is clove bud oil preferred for flavours?",
      answer:
        "Clove bud oil contains much more eugenyl acetate than leaf or stem oil: 8–15% under ISO 3142. In trade practice this is linked with a rounder, sweeter clove note. Leaf oil is usually described as sharper and more phenolic, so it is used more where eugenol content is the main need.",
    },
    {
      question: "What is the ISO standard for clove leaf oil?",
      answer:
        "Clove leaf oil is covered by ISO 3141:1997, Oil of clove leaves. It sets a GC profile of 80–92% eugenol, 4–17% beta-caryophyllene and 0.2–1% eugenyl acetate. It also sets relative density, refractive index and minimum total phenols. Bud oil is ISO 3142 and stem oil is ISO 3143.",
    },
    {
      question: "Is eugenol the same as clove oil?",
      answer:
        "No. Clove oil is a natural mixture led by eugenol, with eugenyl acetate, beta-caryophyllene and minor constituents. Eugenol (CAS 97-53-0) is the single compound, supplied at a defined assay such as 99%+. Choose the oil for natural character and eugenol for a fixed, consistent material.",
    },
    {
      question: "Do clove oils need an allergen declaration?",
      answer:
        "Usually, for cosmetic and fragrance use. Eugenol is a listed fragrance allergen in Annex III of the EU Cosmetics Regulation, and clove oils contain it. Ask your supplier for an allergen declaration and an IFRA statement for the lot, and check your own market's rules.",
    },
    {
      question: "Is clove oil used in oral-care products?",
      answer:
        "Yes. Clove oil and eugenol are used as flavour and fragrance ingredients in oral-care products such as toothpastes and mouthwashes. Oral-care buyers usually specify the plant part, the eugenol range and the documents they need for their market. Rectified oil or bud oil is often chosen for odour and colour.",
    },
  ],
}

export default guide
