export type BuyerGuide = {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle?: string;
  description: string;
  excerpt: string;
  tags?: string[];
  markdownSection?: "Buyer Guides" | "Building Wire Buyer Guides" | "Standards & Specification Guides";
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
  {
    slug: "single-core-vs-multicore-power-cables",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Power Cable"],
    title: "Single-Core vs Multicore Power Cables — How Many Metres Should You Order?",
    metaTitle: "Single-Core vs Multicore Power Cables | 3 × 1C vs 1 × 3C",
    description: "Compare a 3 × 1C feeder with a 1 × 3C cable, convert route length to order metres and check the unit behind each quotation.",
    excerpt: "Work out the cable metres for a three-phase feeder and compare two quotes on the same basis.",
  },
  {
    slug: "iec-60228-conductor-classes-1-2-5-6",
    markdownSection: "Standards & Specification Guides",
    tags: ["Buyer Guide", "Conductors"],
    title: "IEC 60228 Conductor Classes 1, 2, 5 and 6 Explained",
    metaTitle: "IEC 60228 Conductor Classes 1, 2, 5 and 6 | 6 mm² Example",
    description: "Compare solid, stranded and flexible copper conductors using a 6 mm² example. Check strand diameter and DC resistance against the right class.",
    excerpt: "See why two 6 mm² copper conductors can look different and how to check the figures on a test sheet.",
  },
  {
    slug: "iec-60502-1-vs-iec-60502-2",
    markdownSection: "Standards & Specification Guides",
    tags: ["Buyer Guide", "Power Cable Standards"],
    title: "IEC 60502-1 vs IEC 60502-2 — Which Part Belongs on the Cable Order?",
    metaTitle: "IEC 60502-1 vs IEC 60502-2 | Voltage Scope and GB/T Review",
    description: "Check which part of IEC 60502 a cable schedule calls for, then compare a Chinese GB/T 12706 submission with the project requirements.",
    excerpt: "Review two power cable lines and see what to ask when the supplier submits a GB/T report for an IEC order.",
  },
  {
    slug: "h07v-u-vs-h07v-r-vs-h07v-k",
    markdownSection: "Building Wire Buyer Guides",
    tags: ["Buyer Guide", "Building Wire"],
    title: "H07V-U vs H07V-R vs H07V-K — A Building Wire Buyer’s Guide",
    metaTitle: "H07V-U vs H07V-R vs H07V-K | 450/750 V Building Wire",
    description: "Read the U, R and K suffixes on 450/750 V PVC building wire and compare a Chinese supplier’s proposed conductor, marking and approval documents.",
    excerpt: "Compare three wire designations and check a proposed BV or BVR offer before approving a coil label.",
  },
  {
    slug: "control-cable-vs-instrumentation-cable",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Industrial Control"],
    title: "Control Cable vs Instrumentation Cable — How to Read Cores and Pairs",
    metaTitle: "Control Cable vs Instrumentation Cable | Cores and Pairs",
    description: "Compare 4C × 1.5 mm² with 2P × 1.5 mm². Use the signal list and wiring diagram to review a control or instrumentation cable quotation.",
    excerpt: "Match a cable schedule to relay wiring or transmitter loops and find the missing details in a four-conductor offer.",
  },
  {
    slug: "individual-vs-overall-screen-instrumentation-cables",
    markdownSection: "Standards & Specification Guides",
    tags: ["Buyer Guide", "Instrumentation"],
    title: "Individual vs Overall Screens in Instrumentation Cables",
    metaTitle: "Individual vs Overall Screen | Instrumentation Cables",
    description: "Read a two-pair instrumentation cable drawing. Locate individual and overall screens, identify drain wires and flag quotation differences.",
    excerpt: "Find out exactly what a supplier has put around each pair and around the complete cable assembly.",
  },
  {
    slug: "1000v-vs-1500v-solar-dc-cables",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Solar Cable"],
    title: "1000 V vs 1500 V Solar DC Cables — Which Voltage Is on the Datasheet?",
    metaTitle: "1000 V vs 1500 V Solar DC Cable | How to Read the Rating",
    description: "Separate PV system voltage, rated DC voltage and maximum permitted voltage. Check a supplier’s cable data against a solar project schedule.",
    excerpt: "Review a solar cable offer when the inverter schedule, cable marking and datasheet show different voltage figures.",
  },
  {
    slug: "60245-iec-53-vs-57-vs-66",
    markdownSection: "Standards & Specification Guides",
    tags: ["Buyer Guide", "Rubber Cable"],
    title: "60245 IEC 53, 57 and 66 — How to Read a Rubber Cable Marking",
    metaTitle: "60245 IEC 53 vs 57 vs 66 | Rubber Flexible Cable Types",
    description: "Compare 60245 IEC 53, 57 and 66 by voltage, sheath and duty. Check H05RR-F, H05RN-F and H07RN-F references on a supplier’s offer.",
    excerpt: "Use a partial cord marking to compare sheath material, duty and voltage before requesting a replacement.",
  },
  {
    slug: "swa-cable-price-per-metre-vs-installed-cost",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Low Voltage"],
    title: "4C × 70 mm² SWA Cable — Supply Price vs Installed Rate",
    metaTitle: "4C × 70 mm² SWA Cable — Supply Price vs Installed Rate",
    description: "Compare a 4C 70 mm² SWA cable supply rate per metre with an installed BOQ rate. Check order lengths, packing, freight and site scope.",
    excerpt: "Work through a 190 m cable order for a 180 m run and separate the cost of the cable from the installed rate.",
  },
  {
    slug: "na2xseby-vs-na2xseyby-12-20-kv-cable",
    markdownSection: "Standards & Specification Guides",
    tags: ["Buyer Guide", "Medium Voltage"],
    title: "NA2XSEBY vs NA2XSEYBY in a 12/20 kV Cable Schedule",
    metaTitle: "NA2XSEBY vs NA2XSEYBY for 12/20 kV Cables",
    description: "Compare two Indonesian 3 × 240 mm² cable entries. Check CTS, CWS, double steel tape armour and water blocking against the actual cable drawing.",
    excerpt: "Read two 12/20 kV entries side by side and ask for a drawing that identifies the metallic screen and water-blocking layers.",
  },
  {
    slug: "bonded-vs-strippable-insulation-screen-mv-cable",
    markdownSection: "Standards & Specification Guides",
    tags: ["Buyer Guide", "Screening & Construction"],
    title: "Bonded vs Strippable Insulation Screens on MV XLPE Cables",
    metaTitle: "Bonded vs Strippable MV Cable Insulation Screens",
    description: "Identify the semiconducting layer over XLPE, distinguish it from the copper screen and request evidence for the screen type in an MV cable tender.",
    excerpt: "Match a tender’s strippable screen clause to the correct layer on an MV cable drawing and check the evidence offered.",
  },
  {
    slug: "4c-cable-cw-cpc-boq-meaning",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Low Voltage"],
    title: "What Does “4C c/w CPC” Mean on a Cable BOQ?",
    metaTitle: "4C c/w CPC Meaning on a Cable BOQ",
    description: "Decode 4C, c/w and CPC in a submain cable schedule. See when a separate protective conductor is specified and how to request the missing details.",
    excerpt: "Compare two Malaysian BOQs and separate the main cable, protective conductor and installation allowance before quoting.",
  },
  {
    slug: "sector-shaped-vs-round-aluminium-conductors",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Cable Construction"],
    title: "Sector-Shaped vs Round Conductors in a 4-Core Aluminium Cable",
    metaTitle: "Sector vs Round Conductors in 4 × 185 mm² Aluminium Cable",
    description: "A round cable can contain sector-shaped conductors. Compare two 4 × 185 mm² offers by conductor shape, compaction, finished diameter and drawing.",
    excerpt: "Find out why a round finished cable can contain sector-shaped conductors and which dimensions belong on the quote.",
  },
  {
    slug: "12-core-control-cable-identification-spare-cores",
    markdownSection: "Buyer Guides",
    tags: ["Buyer Guide", "Industrial Control"],
    title: "12-Core Control Cable Identification — Numbers, Colours and Spare Cores",
    metaTitle: "12-Core Control Cable Numbers, Colours and Spare Cores",
    description: "Check whether 12 cores include spares. Match printed numbers, insulation colours and terminal references to the correct control cable schedule.",
    excerpt: "Reconcile a 12-core schedule with the terminal list and send the factory an unambiguous numbering requirement.",
  },
  {
    slug: "apvpu-1x240-25-10-cable-english-rfq",
    markdownSection: "Standards & Specification Guides",
    tags: ["Buyer Guide", "Cable Specifications"],
    title: "How to Write an English RFQ for АПвПу 1х240/25-10 Cable",
    metaTitle: "АПвПу 1х240/25-10 Cable — English RFQ Guide",
    description: "Translate APvPu 1x240/25-10 into an English RFQ while retaining the Cyrillic code, the 25 mm² copper screen and the original voltage entry.",
    excerpt: "Keep the original Cyrillic code, distinguish the copper screen from the main conductor and request a documented comparison.",
  },
  {
    slug: "iec-60332-1-2-vs-iec-60332-3-24",
    markdownSection: "Standards & Specification Guides",
    tags: ["Buyer Guide", "Quality & Testing"],
    title: "IEC 60332-1-2 vs IEC 60332-3-24 — Which Test Does the Tender Specify?",
    metaTitle: "IEC 60332-1-2 vs IEC 60332-3-24 Category C",
    description: "Compare single-cable and bunched Category C flame tests. Match the IEC part, edition, tested cable and evidence scope to each tender requirement.",
    excerpt: "Check whether a flame test report covers the specified arrangement, edition and cable construction before closing a tender item.",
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
