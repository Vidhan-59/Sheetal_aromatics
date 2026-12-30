import type { Guide } from "@/lib/content/guides"

const guide: Guide = {
  slug: "food-preservatives-guide",
  title: "Sodium benzoate, potassium sorbate or calcium propionate? Choosing a food preservative",
  seoTitle: "Benzoate vs Sorbate vs Propionate Preservatives",
  quickAnswer: {
    question: "Sodium benzoate, potassium sorbate or calcium propionate: which should you use?",
    answer:
      "The choice depends mostly on the product's pH. Sodium benzoate (E211) works best in clearly acidic products, roughly pH 4.5 and below, such as soft drinks, juices and sauces. Potassium sorbate (E202) stays useful up to around pH 6.5, for cheese, bakery products and wine. Calcium propionate (E282) suits bread, with little effect on baker's yeast.",
  },
  description:
    "How the three most common food preservatives differ — the pH range each works in, which foods they suit, and what to specify when you buy them.",
  datePublished: "2026-10-21",
  dateModified: "2026-12-06",
  readingMinutes: 6,
  audience:
    "Food, beverage, personal-care and pharmaceutical formulators and buyers choosing between weak-acid preservatives.",
  sections: [
    {
      heading: "Why pH decides most of the choice",
      paragraphs: [
        "Sodium benzoate, potassium sorbate and calcium propionate are all salts of weak organic acids. In each case it is mainly the undissociated acid that inhibits microbes, and the proportion of undissociated acid rises as pH falls. So each preservative has a pH range in which it works well, and outside that range a much higher dose achieves much less.",
      ],
    },
    {
      heading: "The three compared",
      paragraphs: [
        "The pKa values below are standard reference figures for the parent acids. At a pH equal to the pKa, half the acid is undissociated; one pH unit above it, only about a tenth is.",
      ],
      table: {
        caption: "Sodium benzoate, potassium sorbate and calcium propionate at a glance",
        columns: ["Preservative", "E number", "Active form / effective pH range", "Typical applications"],
        rows: [
          [
            "Sodium benzoate",
            "E211",
            "Undissociated benzoic acid (pKa about 4.2); most effective in clearly acidic products, roughly pH 4.5 and below",
            "Carbonated soft drinks, fruit juices, sauces, pickles, chutneys and syrups; liquid pharmaceutical and personal-care products",
          ],
          [
            "Potassium sorbate",
            "E202",
            "Undissociated sorbic acid (pKa about 4.8); remains useful over a wider range, up to around pH 6.5",
            "Cheese, dairy desserts, chemically leavened bakery products, dried fruit, wine, beverages and cosmetics",
          ],
          [
            "Calcium propionate",
            "E282",
            "Undissociated propionic acid (pKa about 4.9); effective in mildly acidic foods such as bread, with little effect on baker's yeast",
            "Bread and other yeast-raised bakery products, some processed foods, animal feed",
          ],
        ],
      },
    },
    {
      heading: "Sodium benzoate (E211)",
      paragraphs: [
        "Benzoic acid has a pKa of about 4.2, so sodium benzoate is most effective in clearly acidic products — roughly pH 4.5 and below. That makes it a standard choice for carbonated soft drinks, fruit juices, sauces, pickles, chutneys and syrups, as well as liquid pharmaceutical and personal-care products.",
        "In beverages that also contain ascorbic acid (vitamin C), formulators should be aware that benzoate and ascorbate can form trace benzene under heat and light; formulation and storage are managed to prevent this.",
      ],
    },
    {
      heading: "Potassium sorbate (E202)",
      paragraphs: [
        "Sorbic acid has a pKa of about 4.8, so sorbates stay useful up to around pH 6.5 — a wider range than benzoate. Potassium sorbate is effective against moulds and yeasts and is common in cheese, dairy desserts, chemically leavened bakery products, dried fruit, wine and cosmetics. Because it also inhibits yeast, it is generally not added to yeast-raised dough.",
        "Benzoate and sorbate are frequently used together in beverages to cover a broader spectrum of spoilage organisms.",
      ],
    },
    {
      heading: "Calcium propionate (E282)",
      paragraphs: [
        "Calcium propionate inhibits moulds and the bacteria responsible for \"rope\" in bread, while having little effect on baker's yeast. That is why it is the standard preservative for bread and other yeast-raised bakery products. It is also used in some processed foods and in animal feed.",
        "Sodium propionate (E281) is the usual alternative in chemically leavened products such as cakes, because calcium ions can interfere with the action of chemical raising agents.",
      ],
    },
    {
      heading: "Acid or salt?",
      paragraphs: [
        "Each preservative is also available as the free acid: benzoic acid (E210), sorbic acid (E200) and propionic acid (E280). The salts are usually preferred because they dissolve far more readily in water, which makes them easier to dose and to disperse evenly. Once in an acidic product, salt and acid reach the same equilibrium, so the choice is mainly about handling and solubility rather than activity.",
        "When comparing doses, allow for the fact that a kilogram of the salt contains less of the active acid than a kilogram of the free acid, because part of its weight is sodium, potassium or calcium.",
      ],
    },
    {
      heading: "Preservatives are one hurdle among several",
      paragraphs: [
        "Weak-acid preservatives slow the growth of spoilage organisms; they do not sterilise a product or make up for poor hygiene. They work best as one of several barriers — low pH, reduced water activity, heat treatment, clean filling and suitable packaging — that together keep a product stable for its intended shelf life.",
        "A product with a heavy initial microbial load can spoil even with a preservative present, and some spoilage yeasts, such as Zygosaccharomyces bailii, are notably tolerant of weak acids. Shelf-life and challenge testing on the finished product show whether a formulation is adequately protected.",
      ],
    },
    {
      heading: "Formulation points",
      paragraphs: ["A few handling details prevent common problems:"],
      list: [
        "Dissolve sodium benzoate in water before acidulants are added. Benzoic acid is much less soluble than its sodium salt and can precipitate from concentrated acidic syrups.",
        "In wine, sorbate is usually used together with sulphur dioxide, because lactic acid bacteria can convert sorbic acid into a compound with a geranium-like off-odour.",
        "Sorbates can be applied to surfaces — as a dip or spray on cheese or baked goods — as well as mixed into the product.",
      ],
    },
    {
      heading: "Where sorbitol fits",
      paragraphs: [
        "Sorbitol (E420) is not a preservative but is often bought alongside them. As a humectant it binds water and keeps products soft and moist; sorbitol 70% solution is widely used in toothpaste, confectionery and pharmaceutical syrups.",
      ],
    },
    {
      heading: "Regulation and labelling",
      paragraphs: [
        "Which preservatives are permitted, in which foods and at what level, is set by the regulations of the market where the product is sold — for example FSSAI in India, the Codex General Standard for Food Additives for many export markets, or Regulation (EC) No 1333/2008 in the European Union. Always check the current rules for your product category before formulating.",
        "Labels normally declare a preservative by its function and its name or code. E numbers are used in the EU; the Codex International Numbering System (INS) uses the same numerals for these three additives and is used in many other markets, including India.",
      ],
    },
    {
      heading: "What to specify when buying",
      paragraphs: [
        "Food-grade material is usually specified against a recognised standard, such as the JECFA specifications, the EU specifications for food additives or the Food Chemicals Codex, or a pharmacopoeia for pharmaceutical use. When buying, state:",
      ],
      list: [
        "Food, pharma or technical grade, and the standard you work to",
        "Physical form — powder, granules or, for sorbitol, crystallising or non-crystallising solution",
        "Documents required with each lot (COA, SDS)",
        "Regular volume and preferred pack size",
      ],
    },
    {
      heading: "Sourcing food preservatives from Sheetal Aromatics",
      paragraphs: [
        "Sheetal Aromatics lists Sodium Benzoate (CAS 532-32-1, powder or granules), Potassium Sorbate (CAS 24634-61-5, granules or powder) and Calcium Propionate (CAS 4075-81-4, powder) in its Food & Pharma Ingredients range, alongside Sorbitol 70% Solution (CAS 50-70-4).",
        "The grade is confirmed against your specification at enquiry. State the standard you buy to, such as FCC or a pharmacopoeia, the physical form, the quantity, the packing and the documents your market needs. Export shipments leave from Mundra, Kandla, Hazira or Nhava Sheva on EXW, FOB, CFR or CIF terms, with the COA, SDS, certificate of origin and shipping documents.",
        "To request a quotation, COA or sample, use the quotation form at sheetalaromatics.com/request-a-quote, email info@sheetalaromatics.com or message +91 98241 69906 on WhatsApp.",
      ],
    },
  ],
  relatedProducts: ["sodium-benzoate", "potassium-sorbate", "calcium-propionate", "sorbitol-70-solution"],
  relatedGuides: ["potassium-sorbate-e202-specification", "sorbitol-70-crystallising-vs-non-crystallising", "chemical-quotation-checklist"],
  relatedIndustries: ["food-and-beverage", "cosmetics-and-personal-care", "pharmaceutical"],
  relatedCategories: ["food-pharma-ingredients"],
  sources: [
    { label: "EUR-Lex — Regulation (EC) No 1333/2008 on food additives", href: "https://eur-lex.europa.eu/eli/reg/2008/1333/oj" },
    { label: "Codex Alimentarius (FAO/WHO) — General Standard for Food Additives and INS", href: "https://www.fao.org/fao-who-codexalimentarius/" },
    { label: "Food Safety and Standards Authority of India (FSSAI)", href: "https://www.fssai.gov.in" },
    { label: "PubChem, US National Library of Medicine — benzoic, sorbic and propionic acid records", href: "https://pubchem.ncbi.nlm.nih.gov" },
  ],
  faqs: [
    {
      question: "Which preservative is used in soft drinks?",
      answer:
        "Sodium benzoate is the standard preservative for acidic soft drinks and juices, because benzoic acid works best below about pH 4.5. It is often combined with potassium sorbate to cover a wider range of yeasts and moulds. Which preservatives are permitted, and at what level, depends on the rules of the country where the drink is sold, so check those first.",
    },
    {
      question: "Why is calcium propionate used in bread rather than potassium sorbate?",
      answer:
        "Calcium propionate inhibits moulds and the bacteria that cause rope in bread, but has little effect on baker's yeast, so the dough still rises normally. Potassium sorbate also slows yeast, which makes it better suited to chemically leavened products such as cakes, or to surface treatment of baked goods after fermentation is complete.",
    },
    {
      question: "Can sodium benzoate and potassium sorbate be used together?",
      answer:
        "Yes. The two are frequently combined, particularly in soft drinks, sauces and syrups, because together they cover a broader range of spoilage yeasts and moulds than either does alone. Both work best in acidic conditions. The combination, and the level of each, must still comply with the food additive rules of the market where the product is sold.",
    },
    {
      question: "What do the codes E211, E202 and E282 mean?",
      answer:
        "They are the European Union codes for approved food additives: E211 is sodium benzoate, E202 is potassium sorbate and E282 is calcium propionate. The Codex Alimentarius International Numbering System uses the same numerals, written as INS 211, INS 202 and INS 282, and many countries outside the EU use those codes on food labels.",
    },
  ],
}

export default guide
