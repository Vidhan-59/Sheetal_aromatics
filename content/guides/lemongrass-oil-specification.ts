import type { Guide } from "@/lib/content/guides"

const guide: Guide = {
  slug: "lemongrass-oil-specification",
  /** H1. Contains the primary keyword. */
  title: "Lemongrass oil specification: East Indian vs West Indian, citral content and what to put in a bulk order",
  /** Title tag, max 60 characters, primary keyword near the start. */
  seoTitle: "Lemongrass Oil Specification: Citral, ISO 4718, East vs West",
  /** The main query answered directly in 40–60 words. */
  quickAnswer: {
    question: "What should a bulk lemongrass oil specification include?",
    answer:
      "A bulk lemongrass oil specification should name the species (Cymbopogon flexuosus or Cymbopogon citratus) and the standard, ISO 4718 or ISO 3217. Add citral as geranial plus neral by GC, or carbonyl content by the oximation method, stating which. Then list density, refractive index, optical rotation, ethanol solubility, the documents per lot and the packing.",
  },
  /** Meta description, 140–155 characters. */
  description:
    "How to write a lemongrass oil specification: East vs West Indian oil, citral by GC or oximation, ISO 4718 limits, physical constants, documents, storage.",
  datePublished: "2026-12-21",
  dateModified: "2026-12-21",
  author: "vidhan-shah",
  readingMinutes: 11,
  audience:
    "Buyers and importers of bulk lemongrass oil at perfumery, soap and household-product, flavour and aroma-chemical companies, mainly overseas, sourcing from India.",
  sections: [
    {
      heading: "Key takeaways",
      paragraphs: [],
      list: [
        "Lemongrass oil is traded as two types: East Indian oil from Cymbopogon flexuosus (ISO 4718:2004) and West Indian oil from Cymbopogon citratus (ISO 3217:1974).",
        "ISO 4718 sets GC ranges of 25.0–35.0% neral and 35.0–47.0% geranial for East Indian oil. Together, these two isomers make up citral.",
        "Citral by GC area % and carbonyl content by the hydroxylamine (oximation) method are different measurements. State the method beside every citral figure in your specification.",
        "Ask for a COA per lot, the SDS and a certificate of origin. Ask for an IFRA statement and an EU allergen declaration if you make cosmetics or fragrances.",
        "Citral degrades with air, light and heat, so specify full, tightly closed containers and check the COA date against the arrival date.",
      ],
    },
    {
      heading: "What is lemongrass oil and who buys it in bulk?",
      paragraphs: [
        "Lemongrass oil is an essential oil obtained by steam distillation of the aerial parts of Cymbopogon grasses. Its main constituent is citral, a mixture of two isomeric aldehydes, geranial and neral, which give the oil its strong lemon odour. A bulk lemongrass oil specification is therefore built around citral and around the species the oil comes from.",
        "Bulk buyers fall into four groups. Perfumers use lemongrass oil as a fresh citrus top note. Soap, detergent and household-product makers use it for fragrance. Flavour houses use it in lemon-type flavours, and aroma-chemical producers use it as a natural source of citral for further chemistry.",
        "Each group checks a different part of the specification. A perfumer cares about odour and allergen paperwork, while an aroma-chemical buyer cares mostly about citral content and its test method. If you are comparing offers now, you can request a quote, COA or sample at sheetalaromatics.com/request-a-quote.",
      ],
    },
    {
      heading: "East Indian vs West Indian lemongrass oil: what is the difference?",
      paragraphs: [
        "East Indian lemongrass oil comes from Cymbopogon flexuosus, grown mainly in India and also called Cochin lemongrass. West Indian lemongrass oil comes from Cymbopogon citratus, grown in many tropical countries. Both oils are citral-led, but each type has its own ISO standard with different physical constants.",
        "The most practical difference for a buyer is solubility in alcohol. ISO 4718:2004 requires East Indian oil to give a clear solution in no more than 3 volumes of 70% ethanol. For West Indian oil, ISO 3217:1974, as summarised on the ISO catalogue page, says freshly distilled oil dissolves in 70% ethanol, but solubility falls on storage.",
        "This matters for alcohol-based perfumes and colognes. An older West Indian lot may stay hazy in a hydroalcoholic base, while an East Indian lot that meets ISO 4718 should not. The table below sets the two standards side by side.",
      ],
      table: {
        caption: "East Indian vs West Indian lemongrass oil: ISO requirements compared",
        columns: ["Property", "East Indian oil (C. flexuosus), ISO 4718:2004", "West Indian oil (C. citratus), ISO 3217:1974"],
        rows: [
          ["Odour (as described in the standard)", "Strong, green, resembling citral", "Not checked for this guide"],
          ["Colour", "Pale yellow to yellowish brown", "Not checked for this guide"],
          ["Relative density at 20 °C", "0.885 to 0.905", "0.872 to 0.897"],
          ["Refractive index at 20 °C", "1.483 to 1.489", "1.4830 to 1.4890"],
          ["Optical rotation at 20 °C", "−4° to +1°", "−3° to +1°"],
          [
            "Solubility in 70% ethanol",
            "Clear solution in 3 volumes or less",
            "Soluble when freshly distilled; solubility falls on storage",
          ],
          [
            "Citral requirement",
            "Neral 25.0–35.0% and geranial 35.0–47.0% by GC (chromatographic profile)",
            "Carbonyl compounds, expressed as citral: 75% minimum",
          ],
          ["Status on ISO's catalogue", "Current; confirmed in 2023", "Current; confirmed in 2021"],
        ],
      },
    },
    {
      heading: "What citral content should you expect in lemongrass oil?",
      paragraphs: [
        "For East Indian lemongrass oil, ISO 4718:2004 sets neral at 25.0–35.0% and geranial at 35.0–47.0% of the GC profile. Adding the limits gives a citral content of roughly 60% to 82% for oil that meets the standard. For West Indian oil, ISO 3217:1974 sets carbonyl compounds, expressed as citral, at 75% minimum.",
        "ISO 4718 also lists the minor constituents of East Indian oil, which help confirm identity and spot adulteration. The full chromatographic profile is shown below. Ask the supplier for the GC chromatogram of the lot, not just the citral total, if your formula depends on the minor notes.",
        "Citral content varies with the crop, the harvest and the distillation, so one lot can differ from the next. Agree a minimum citral content, or a range, against your own formula, and check it on every COA.",
      ],
      table: {
        caption: "Chromatographic profile of East Indian lemongrass oil (Cymbopogon flexuosus), ISO 4718:2004, Table 1",
        columns: ["Component", "Minimum %", "Maximum %"],
        rows: [
          ["Limonene", "0.5", "3.5"],
          ["6-Methyl-5-hepten-2-one", "0.1", "2.0"],
          ["Caryophyllene", "0.2", "3.5"],
          ["Neral", "25.0", "35.0"],
          ["Geranial", "35.0", "47.0"],
          ["Geranyl acetate", "0.5", "6.0"],
          ["Geraniol", "1.5", "8.0"],
        ],
      },
    },
    {
      heading: "How is citral in lemongrass oil measured: GC or oximation?",
      paragraphs: [
        "Citral in lemongrass oil is measured in two ways, and the results are not directly comparable. Gas chromatography (GC) separates geranial and neral and reports each as a percentage of the total peak area. The older chemical method reacts all carbonyl compounds with hydroxylammonium chloride and reports the total as citral.",
        "The chemical method is ISO 1279, which the first edition of ISO 4718 (1981) used to set a carbonyl requirement. It counts every aldehyde and ketone in the oil, including 6-methyl-5-hepten-2-one and citronellal, not just geranial and neral. A carbonyl figure therefore describes a different quantity from a GC citral figure for the same lot.",
        "GC area % is not a true weight percentage either, because detector response differs slightly between compounds. The current ISO 4718 uses GC area % on purpose: its chromatographic profile follows ISO 11024. In practice, write the method beside the number, for example \"citral (geranial + neral) by GC, area %, 75% min\".",
      ],
      list: [
        "Specify by GC when you need to know geranial, neral and the minor constituents separately, as most fragrance and flavour buyers do.",
        "Specify by carbonyl content when you work to ISO 3217 or to an older internal standard that uses ISO 1279.",
        "Never compare a GC citral figure from one supplier with a carbonyl figure from another. Ask both for the same method.",
      ],
    },
    {
      heading: "What should a bulk lemongrass oil specification include?",
      paragraphs: [
        "A bulk lemongrass oil specification should identify the oil, set limits for citral and the physical constants, and name the documents and packing. The checklist below can be copied into a purchase specification. The physical-constant limits are the ISO 4718 figures for East Indian oil; replace them with ISO 3217 or your own limits for West Indian oil.",
      ],
      table: {
        caption: "Bulk lemongrass oil specification checklist",
        columns: ["Item", "What to write", "Reference or method"],
        rows: [
          ["Botanical source", "Cymbopogon flexuosus (East Indian) or Cymbopogon citratus (West Indian)", "Species named on COA and label"],
          ["Plant part and process", "Aerial parts or leaves, steam distilled; state if you need rectified oil", "Supplier declaration"],
          ["Standard", "ISO 4718:2004 or ISO 3217:1974, or your own specification", "Name it on the purchase order"],
          ["Appearance and colour", "Clear, mobile liquid; pale yellow to yellowish brown", "Visual, ISO 4718"],
          ["Odour", "Matches your approved reference sample", "Olfactory comparison"],
          ["Citral content", "Geranial + neral, minimum or range, with the method stated", "GC area % (ISO 11024) or carbonyl (ISO 1279)"],
          ["Relative density at 20 °C", "0.885 to 0.905 for East Indian oil", "ISO 279"],
          ["Refractive index at 20 °C", "1.483 to 1.489 for East Indian oil", "ISO 280"],
          ["Optical rotation at 20 °C", "−4° to +1° for East Indian oil", "ISO 592"],
          ["Solubility in ethanol", "Clear in 3 volumes of 70% ethanol (East Indian oil)", "ISO 875"],
          ["Documents per lot", "COA with GC result, SDS, certificate of origin; IFRA statement and allergen declaration if needed", "See the documents section below"],
          ["Packing", "Drum type and size, headspace, labelling and any private label", "Agreed with the supplier"],
          ["Sample", "Pre-shipment sample from the same lot, retained by both sides", "Agreed with the supplier"],
        ],
      },
    },
    {
      heading: "Which documents should come with a lemongrass oil shipment?",
      paragraphs: [
        "A lemongrass oil export shipment should carry a certificate of analysis for the lot, a safety data sheet and a certificate of origin. The commercial invoice, packing list and bill of lading travel with them. Ask for the COA and GC chromatogram before dispatch, so your quality team can approve the lot while it is in transit.",
        "Cosmetic and fragrance buyers usually need two more documents. The first is an IFRA conformity statement, because citral and geraniol are covered by IFRA Standards. The second is an allergen declaration, because citral, geraniol and limonene are fragrance allergens listed in Annex III of the EU Cosmetics Regulation (EC) No 1223/2009.",
        "EU rules on citral changed recently. Commission Regulation (EU) 2026/909 amended the Annex III entry for citral and set maximum concentrations by product type. Read the current text on EUR-Lex for the limits, because they depend on your product type.",
        "Because citral varies from lot to lot, a cosmetic formula that is close to a limit can move over it with a richer lot. Ask for the citral result on each lot's COA and recalculate before you dose.",
      ],
    },
    {
      heading: "Is lemongrass oil shipped as dangerous goods?",
      paragraphs: [
        "Lemongrass oil is usually not a flammable liquid for sea transport, but it may still be a dangerous good. ISO 4718:2004 gives a mean flash point of +89 °C for East Indian oil, measured with Pensky-Martens equipment. That is above the 60 °C limit for Class 3 flammable liquids.",
        "Many supplier safety data sheets classify lemongrass oil as hazardous to the aquatic environment. They ship it as UN 3082, environmentally hazardous substance, liquid, n.o.s., in Class 9. Other SDSs differ, so the classification is checked for each lot rather than assumed.",
        "Citral itself (CAS 5392-40-5) has a harmonised classification in Annex VI of the EU CLP Regulation as a skin irritant and skin sensitiser. Read Sections 2 and 14 of the SDS for the lot you buy. Confirm the transport classification with your freight forwarder before booking.",
      ],
    },
    {
      heading: "How should lemongrass oil be stored?",
      paragraphs: [
        "Store lemongrass oil in full, tightly closed containers in a cool, dark place. Citral is an unsaturated aldehyde that reacts with air, light and heat. Over time this can lower the citral content and change the odour.",
        "Keep headspace small and reseal drums promptly after sampling. If you split a drum, transfer the oil to smaller full containers rather than leaving a half-empty drum. ISO/TR 210 gives general rules for packaging, conditioning and storage of essential oils.",
        "For West Indian oil, storage also affects solubility. ISO 3217 notes that solubility in ethanol falls on storage, so retest an older lot before using it in an alcohol-based product.",
      ],
    },
    {
      heading: "Sourcing lemongrass oil from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics is a supplier and exporter of aromatic and specialty chemicals and essential oils in Ahmedabad, India, operating since 2005. The firm is mainly a trader: it sources its catalogue rather than manufacturing it. It exports to 5+ countries, and its registrations are GST No. 24ABEFS0254K1Z9 and IEC No. 0805014608.",
        "Sheetal Aromatics supplies Lemongrass Oil as a steam-distilled natural essential oil from the leaves of Cymbopogon flexuosus or Cymbopogon citratus, in liquid form. The constituent profile is confirmed per lot, and the citral range is quoted against your specification.",
        "Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms. Each shipment carries the COA, SDS, certificate of origin and shipping documents. Custom packaging and private labelling are available, and sample terms are confirmed for each enquiry.",
        "To get a comparable quotation in one round, send the following:",
      ],
      list: [
        "Species: East Indian (Cymbopogon flexuosus) or West Indian (Cymbopogon citratus), and the ISO standard you work to",
        "Citral limit and its method: GC area % or carbonyl content",
        "Any physical constants and minor-constituent limits you test",
        "Documents needed beyond the COA, SDS and certificate of origin, such as an IFRA statement or allergen declaration",
        "Quantity, pack size, destination port and preferred Incoterm",
        "Request a quote, COA or sample at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: ["lemongrass-oil"],
  relatedGuides: ["ship-dangerous-goods-from-india", "chemical-quotation-checklist", "importing-chemicals-from-india"],
  relatedIndustries: ["fragrance-and-flavour", "cosmetics-and-personal-care", "chemical-synthesis"],
  relatedCategories: ["essential-oils"],
  sources: [
    {
      label: "ISO 4718:2004, Oil of lemongrass [Cymbopogon flexuosus (Nees ex Steudel) J.F. Watson]",
      href: "https://www.iso.org/standard/32032.html",
    },
    { label: "ISO 3217:1974, Oil of lemongrass (Cymbopogon citratus)", href: "https://www.iso.org/standard/8421.html" },
    { label: "ISO 4718:1981 (withdrawn first edition), Oil of lemongrass", href: "https://www.iso.org/standard/10701.html" },
    {
      label: "European Commission: fragrance allergens labelling in cosmetic products",
      href: "https://single-market-economy.ec.europa.eu/sectors/cosmetics/cosmetic-products-specific-topics/fragrance-allergens-labelling_en",
    },
    { label: "EUR-Lex: Commission Regulation (EU) 2026/909 amending the Cosmetics Regulation", href: "https://eur-lex.europa.eu/eli/reg/2026/909/oj" },
    { label: "International Fragrance Association (IFRA): Standards documentation", href: "https://ifrafragrance.org/safe-use/standards-documentation" },
    { label: "PubChem, US National Library of Medicine: citral (CID 638011)", href: "https://pubchem.ncbi.nlm.nih.gov/compound/638011" },
  ],
  faqs: [
    {
      question: "What is the difference between East Indian and West Indian lemongrass oil?",
      answer:
        "East Indian lemongrass oil comes from Cymbopogon flexuosus and follows ISO 4718:2004. West Indian oil comes from Cymbopogon citratus and follows ISO 3217:1974. Both are citral-led. East Indian oil should dissolve clearly in 3 volumes of 70% ethanol, while West Indian oil loses solubility in ethanol on storage.",
    },
    {
      question: "What is the citral content of lemongrass oil?",
      answer:
        "ISO 4718:2004 sets neral at 25.0–35.0% and geranial at 35.0–47.0% by GC for East Indian lemongrass oil, roughly 60–82% citral in total. ISO 3217:1974 sets at least 75% carbonyl compounds, expressed as citral, for West Indian oil. Actual content varies by lot, so check each COA.",
    },
    {
      question: "Is citral by GC the same as citral by oximation?",
      answer:
        "No. GC reports geranial and neral as a percentage of peak area. The oximation method (ISO 1279) measures all carbonyl compounds and expresses them as citral, so it also counts other aldehydes and ketones. Use one method for all suppliers and write it in your specification.",
    },
    {
      question: "Is lemongrass oil a flammable dangerous good?",
      answer:
        "ISO 4718:2004 gives a mean flash point of +89 °C for East Indian lemongrass oil, above the 60 °C limit for Class 3 flammable liquids. Many SDSs still list it as UN 3082, Class 9, because it is hazardous to the aquatic environment. Check Section 14 of the SDS for each lot.",
    },
    {
      question: "Which documents do cosmetic buyers need for lemongrass oil?",
      answer:
        "Cosmetic buyers usually need a COA with the GC citral result, the SDS and a certificate of origin. Many also need an IFRA conformity statement and an allergen declaration, because citral, geraniol and limonene are listed fragrance allergens in the EU. State these needs in the first enquiry.",
    },
  ],
}

export default guide
