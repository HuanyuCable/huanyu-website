export type BuyerGuide = {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle?: string;
  description: string;
  excerpt: string;
  tags?: string[];
  markdownSection?: "Buyer Guides" | "Standards & Specification Guides";
};

const markdownGuides: Omit<BuyerGuide, "shortTitle">[] = [
  {
    slug: "cu-xlpe-swa-pvc-cable-meaning",
    markdownSection: "Standards & Specification Guides",
    tags: ["Buyer Guide", "Armoured Cable"],
    title: "How to Read Cu/XLPE/SWA/PVC on a Cable Schedule",
    metaTitle: "Cu/XLPE/SWA/PVC Cable Meaning and YJV32 Checks",
    description: "Read a 4-core 95 mm² SWA cable line, check PVC bedding and see when a Chinese YJV32 or YJV22 offer needs clarification.",
    excerpt: "Check the bedding, steel armour and drum lengths in three offers for the same 4-core feeder.",
  },
  {
    slug: "copper-tape-vs-copper-wire-screen-mv-cables",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Medium Voltage"],
    title: "Copper Tape vs Copper Wire Screens in Medium-Voltage Cables",
    metaTitle: "Copper Tape vs Copper Wire Screens in MV Cables",
    description: "Compare 0.1 mm copper tape and a 25 mm² wire screen on an 8.7/15 kV cable. Check the screen location, area basis and fault duty.",
    excerpt: "Find out what a /25 marking tells you and which screen details still need a drawing.",
  },
  {
    slug: "3-5-core-vs-4-core-cable",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Low Voltage"],
    title: "3.5 Core vs 4 Core Cable — What Size Is the Fourth Core?",
    metaTitle: "3.5 Core vs 4 Core Cable and Reduced Neutral Sizes",
    description: "Read a 3.5C × 95 mm² cable enquiry, confirm the fourth conductor’s size and function and write an order line a factory can check.",
    excerpt: "Turn “3.5C × 95” into a clear order line once the engineer confirms the fourth core.",
  },
  {
    slug: "11kv-15kv-33kv-cable-voltage-ratings",
    markdownSection: "Standards & Specification Guides",
    tags: ["Buyer Guide", "Medium Voltage"],
    title: "11 kV, 15 kV and 33 kV Cables — How to Read Voltage Ratings",
    metaTitle: "11 kV, 15 kV and 33 kV Cable Voltage Ratings",
    description: "Read U₀/U (Uₘ), resolve conflicting voltage labels and review a Chinese 35 kV proposal against a 19/33 kV armoured cable tender.",
    excerpt: "Separate network voltage from cable rating before comparing a 33 kV tender with a 35 kV proposal.",
  },
  {
    slug: "xlpe-vs-pvc-insulation-power-cables",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Low Voltage"],
    title: "XLPE vs PVC Insulation in Low-Voltage Power Cables",
    metaTitle: "XLPE vs PVC Insulation in LV Cables | YJV and VV",
    description: "Compare Cu/XLPE/PVC with Cu/PVC/PVC, identify the insulation in Chinese YJV and VV codes and check the original fire requirements.",
    excerpt: "Two offers have the same PVC sheath. Check the insulation, temperature data and fire requirements.",
  },
  {
    slug: "copper-vs-aluminium-power-cable-quotations",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Cable Procurement"],
    title: "Copper vs Aluminium Power Cables — How to Compare Two Offers",
    metaTitle: "Copper vs Aluminium Power Cable Quotations",
    description: "Compare YJV and YJLV cable offers from China. Check conductor sizing, termination costs, drum lengths and the approval needed for a change.",
    excerpt: "Work through a 2,000 m cable comparison, including connections, installation costs and packing.",
  },
  {
    slug: "pvc-vs-pe-outer-sheath-power-cables",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Cable Construction"],
    title: "PVC vs PE Outer Sheath — What to Specify for a Power Cable",
    metaTitle: "PVC vs PE Cable Sheath for Outdoor and Indoor Routes",
    description: "Review PVC and PE cable sheaths for sunlight, wet ducts and building entry. Compare YJV22 and YJV23 against the specified construction.",
    excerpt: "Follow one feeder from an exposed tray through a wet duct to an indoor electrical room.",
  },
  {
    slug: "cable-type-routine-sample-tests",
    markdownSection: "Standards & Specification Guides",
    tags: ["Buyer Guide", "Quality & Testing"],
    title: "Cable Type Tests, Routine Tests and Sample Tests — A Buyer’s Guide",
    metaTitle: "Cable Type Tests vs Routine Tests and Sample Tests",
    description: "Check a GB/T cable test report against an IEC purchase order and trace a tested manufacturing length to two delivery drums.",
    excerpt: "Check which design a report covers and trace a tested cable length to its delivery drums.",
  },
];

export const buyerGuides: BuyerGuide[] = [
  {
    slug: "cable-standards-vs-certifications",
    title: "Cable Standards vs Certifications: What International Cable Buyers Need to Know",
    shortTitle: "Cable Standards vs Certifications",
    metaTitle: "Cable Standards vs Certifications: IEC, EN, UL & CE | HUANYU CABLE",
    description:
      "IEC, EN, BS, UL, CE, TÜV and EAC are not interchangeable. Learn how to distinguish cable standards, test reports, certification and market requirements.",
    excerpt:
      "Understand the difference between cable standards, test evidence, product certification and market conformity markings before approving an RFQ.",
    tags: ["Buyer Guide", "Standards & Certification"],
  },
  {
    slug: "how-to-identify-cable-specifications",
    title: "How to Identify a Cable Specification When You Only Have a Size, Marking or Photo",
    shortTitle: "How to Identify Cable Specifications",
    metaTitle: "How to Identify Cable Specifications from Size or Marking | HUANYU CABLE",
    description:
      "Is “10mm cable” enough for a quote? Learn to identify conductor size, cores, voltage, insulation, screen, armour and missing cable RFQ details.",
    excerpt:
      "Turn an incomplete size, marking or photo into a list of confirmed details and questions for your engineering team.",
    tags: ["Buyer Guide", "Cable Specifications"],
  },
  {
    slug: "shielded-vs-unshielded-control-instrumentation-cables",
    title: "Shielded vs Unshielded Control and Instrumentation Cables: A Buyer's Specification Guide",
    shortTitle: "Shielded vs Unshielded Instrumentation Cables",
    metaTitle: "Shielded vs Unshielded Instrumentation Cables | HUANYU CABLE",
    description:
      "Overall screen, individual pair screen, foil or braid? Learn what buyers should confirm for shielded control and instrumentation cable RFQs.",
    excerpt:
      "Compare screen placement, foil and braid construction, and the questions to resolve before a control or instrumentation cable RFQ.",
    tags: ["Buyer Guide", "Screening & Construction"],
  },
  {
    slug: "cable-procurement-strategy",
    title: "Cable Procurement Strategy: How to Choose, Compare and Buy Power Cables",
    shortTitle: "Cable Procurement Strategy & Power Cable Buying Guide",
    metaTitle: "Power Cable Procurement Strategy & Buying Guide | Huanyu Cable",
    description:
      "Practical cable buying guide for distributors, contractors and EPC buyers: cable types, price factors, RFQs, quality checks and quotation comparison.",
    excerpt:
      "A practical guide to cable types, price factors, quality checks, RFQs, quotation comparison, supplier review, packing and delivery for bulk and project buyers.",
    tags: ["Buyer Guide", "Cable Procurement"],
  },
  {
    slug: "sta-vs-swa-armoured-cable-guide",
    title: "STA vs SWA Armoured Cable: Selection Guide for Underground Power Projects",
    shortTitle: "STA vs SWA Armoured Cable",
    description:
      "Compare STA and SWA armoured power cables by route, mechanical protection, pulling conditions, core configuration and project specification.",
    excerpt:
      "A practical procurement guide to selecting steel tape armour or steel wire armour and preparing a clear cable RFQ.",
    tags: ["Buyer Guide", "Armoured Cable"],
  },
  {
    slug: "medium-voltage-xlpe-cable-selection-guide",
    title: "Medium Voltage XLPE Cable Selection Guide: Voltage Rating, Armour and IEC 60502-2",
    shortTitle: "Medium Voltage XLPE Cable Selection Guide",
    description:
      "A buyer guide to MV XLPE cable voltage class, cores, conductor, screens, armour, sheath, testing, documents and IEC 60502-2 project review.",
    excerpt:
      "A specification and RFQ checklist for EPC teams and project buyers sourcing medium voltage XLPE power cables up to 35 kV.",
    tags: ["Buyer Guide", "Medium Voltage"],
  },
  {
    slug: "what-we-check-when-mv-cable-rfq-only-says-35-kv",
    title: "What We Check When an MV Cable RFQ Only Says “35 kV”",
    shortTitle: "35 kV Cable RFQ: What We Check Before Quotation",
    metaTitle: "35 kV Cable RFQ: What We Check Before Quotation | HUANYU CABLE",
    description:
      "A 35 kV cable request is not enough for an accurate quotation. See the voltage, conductor, screen, armour, testing, drum and BOQ details that should be confirmed before an MV cable RFQ is quotation-ready.",
    excerpt:
      "A practical checklist for turning an incomplete “35 kV cable” inquiry into a quotation-ready MV cable specification.",
    tags: ["Buyer Guide", "Medium Voltage", "RFQ Guide"],
  },
  {
    slug: "cable-documents-epc-buyers-should-request-before-shipment",
    title: "What Cable Documents Should an EPC Buyer Request Before Shipment?",
    shortTitle: "Cable Documents EPC Buyers Should Request Before Shipment",
    metaTitle: "Cable Documents EPC Buyers Should Request Before Shipment | HUANYU CABLE",
    description:
      "A practical checklist of cable datasheets, routine test reports, inspection records, drum schedules, packing documents and project certificates EPC buyers should confirm before shipment.",
    excerpt:
      "A practical checklist for reviewing cable datasheets, test reports, inspection records, drum schedules and project-required documents before shipment.",
    tags: ["Buyer Guide", "EPC Procurement", "Pre-Shipment"],
  },
  {
    slug: "how-cable-drum-length-affects-packing-handling-and-export-freight",
    title: "How Cable Drum Length Affects Packing, Handling and Export Freight",
    shortTitle: "How Cable Drum Length Affects Packing, Handling and Export Freight",
    metaTitle: "How Cable Drum Length Affects Packing, Handling and Export Freight | HUANYU CABLE",
    description:
      "Learn how cable drum length affects drum size, gross weight, continuous cable length, handling, container planning and export freight for project cable orders.",
    excerpt:
      "A practical guide to continuous cable length, drum size, gross weight, handling limits and export packing for project cable orders.",
    tags: ["Buyer Guide", "Packing & Logistics", "EPC Procurement"],
  },
  {
    slug: "pv1-f-vs-h1z2z2-k-solar-cable-selection-guide",
    title: "PV1-F vs H1Z2Z2-K Solar Cable: Selection Guide for PV Projects",
    shortTitle: "PV1-F vs H1Z2Z2-K Solar Cable",
    metaTitle: "PV1-F vs H1Z2Z2-K Solar Cable Selection Guide | HUANYU CABLE",
    description:
      "Compare PV1-F and H1Z2Z2-K solar DC cable requirements for PV projects, including conductor, 4 mm² / 6 mm² sizing, standards, packing and RFQ information.",
    excerpt:
      "A practical guide for comparing solar DC cable designation, conductor, size, standards and RFQ information before quotation.",
    tags: ["Buyer Guide", "Solar Cable"],
  },
  {
    slug: "low-voltage-xlpe-cable-rfq-checklist",
    title: "Low Voltage XLPE Cable RFQ Checklist for 0.6/1 kV Projects",
    shortTitle: "Low Voltage XLPE Cable RFQ Checklist for 0.6/1 kV Projects",
    metaTitle: "Low Voltage XLPE Cable RFQ Checklist: 0.6/1 kV, Conductor, Armour and Sheath | HUANYU CABLE",
    description:
      "A practical RFQ checklist for project buyers sourcing 0.6/1 kV XLPE power cables, covering conductor material, cable construction, armour, sheath, standards and quotation information.",
    excerpt:
      "A practical checklist for confirming 0.6/1 kV cable construction, conductor, armour, sheath, standards and quotation information.",
    tags: ["Buyer Guide", "Low Voltage", "RFQ Guide"],
  },
  {
    slug: "lszh-vs-flame-retardant-vs-fire-resistant-cable",
    title: "LSZH vs Flame-Retardant vs Fire-Resistant Cable: What Project Buyers Should Specify",
    shortTitle: "LSZH vs Flame-Retardant vs Fire-Resistant Cable",
    metaTitle: "LSZH vs Flame-Retardant vs Fire-Resistant Cable: Procurement Guide | HUANYU CABLE",
    description:
      "A practical procurement guide explaining the difference between LSZH, flame-retardant and fire-resistant cable requirements, and what project buyers should confirm before requesting a quotation.",
    excerpt:
      "A procurement guide explaining the difference between smoke, flame-propagation and circuit-integrity requirements.",
    tags: ["Buyer Guide", "Fire Performance"],
  },
  {
    slug: "bv-vs-bvr-building-wire-guide",
    title: "BV vs BVR Cable: Meaning, Differences & Buyer Guide",
    shortTitle: "BV vs BVR Building Wire: Meaning, Differences & Buyer Guide",
    metaTitle: "BV vs BVR Cable: Meaning, Differences & Buyer Guide",
    description:
      "Understand what BV and BVR mean, how rigid and flexible conductor constructions differ, and what international buyers should confirm before ordering PVC building wire.",
    excerpt:
      "A practical guide to BV and BVR building-wire designations, rigid versus flexible conductor construction and the specification details buyers should confirm before quotation.",
    tags: ["Buyer Guide", "Building Wire"],
  },
  {
    slug: "building-wire-size-guide",
    title: "Building Wire Size Guide: What 1.5, 2.5, 4, 6 and 10 mm² Actually Mean",
    shortTitle: "Building Wire Size Guide: 1.5, 2.5, 4, 6 & 10 mm²",
    metaTitle: "Building Wire Sizes: 1.5, 2.5, 4, 6 & 10 mm² | Huanyu Cable",
    description:
      "Understand what 1.5, 2.5, 4, 6 and 10 mm² mean for PVC building wire, how conductor construction changes, and what buyers should confirm before RFQ.",
    excerpt:
      "A buyer guide to 1.5, 2.5, 4, 6 and 10 mm² building-wire sizes, nominal conductor area, BV/BVR construction and what buyers should confirm before quotation.",
    tags: ["Buyer Guide", "Building Wire", "Size Guide"],
  },
  {
    slug: "awg-to-mm2-building-wire-guide",
    title: "AWG to mm² Building Wire Guide: Size Chart & Buyer Checks",
    shortTitle: "AWG to mm² Building Wire: Size Chart & Buyer Guide",
    metaTitle: "AWG to mm² Wire Size Chart for Building Wire | Huanyu Cable",
    description:
      "Compare 16–8 AWG with metric mm² building-wire sizes, nominal conductor areas and buyer checks before substituting an AWG specification.",
    excerpt:
      "Compare AWG nominal conductor areas with metric building-wire sizes and learn what must be checked before an AWG specification is replaced by a metric product.",
    tags: ["Buyer Guide", "Building Wire", "AWG / MM²"],
  },
  ...markdownGuides.map((guide) => ({ ...guide, shortTitle: guide.title })),
];

export function getBuyerGuide(slug: string): BuyerGuide | undefined {
  return buyerGuides.find((guide) => guide.slug === slug);
}
