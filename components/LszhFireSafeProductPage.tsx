import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { TrackedLink } from "@/components/TrackedLink";
import { site } from "@/lib/site";
import guide from "./PowerCableSelection.module.css";

const lszhImages = {
  hero: "/images/products/final-refined/lszh-detail-hero-clean.webp",
  flameRetardant: "/images/products/lszh-fire-safe/zc-yjv-flame-retardant-closeup.png",
  fireResistant: "/images/products/final-refined/lszh-detail-fire-resistant-pair-clean.webp",
  comparison: "/images/products/final-refined/lszh-detail-model-pair-clean.webp",
  wdzn: "/images/products/lszh-fire-safe/wdzn-yjy-lszh-fire-resistant-closeup.png",
  wdzbn: "/images/products/final-refined/lszh-detail-parameter-closeup-clean.webp",
};

const requirementTypes = [
  ["Low smoke and halogen requirements", "Which layers must be halogen-free? Include the smoke density limits (IEC 61034-2), halogen acid gas requirements (IEC 60754-1) and any pH and conductivity limits (IEC 60754-2) specified for the project."],
  ["Flame retardance", "Is the test for a single cable (IEC 60332-1-2) or bunched cables (IEC 60332-3 series)? For bunched cables, include the specified part and category."],
  ["Fire resistance and circuit integrity", "How long must the circuit keep operating during a fire? If IEC 60331 is specified, include the part number and duration. Send any separate mechanical shock or water exposure requirements."],
];

const productFamilies = [
  [
    "LSZH low voltage power cables",
    "Low-smoke, halogen-free sheath options for low voltage power distribution cables where project routes require smoke and halogen control.",
  ],
  [
    "LSZH armoured power cables",
    "Unarmoured, STA or SWA designs can be reviewed separately according to the base cable structure and installation route.",
  ],
  [
    "Fire-resistant power cables",
    "For critical circuits, specify the required operating time under fire conditions and the applicable test method.",
  ],
  [
    "LSZH building wires",
    "Building wire options can be reviewed when indoor distribution, lighting or panel wiring requires low-smoke materials.",
  ],
  [
    "LSZH control cables",
    "Control and instrumentation cable requirements can be reviewed where signal or control routes require LSZH or flame-retardant sheath options.",
  ],
  [
    "Project-specific MV cable review",
    "Medium voltage LSZH or fire-safe requirements can be reviewed per project, with screening, armour, sheath and test scope confirmed separately.",
  ],
];

const referenceRows = [
  ["WDZ", "Halogen-free, low-smoke and flame-retardant", "Confirm the layers covered and the specified flame spread test and category."],
  ["ZR", "Flame-retardant reference", "Usually indicates flame-retardant performance requirements. Test method and flame category are confirmed by project specification."],
  ["NH", "Fire-resistant reference", "Usually indicates a fire-resistant design for circuit integrity under specified test conditions."],
  ["WDZN", "WDZ requirements with fire resistance", "Check the circuit integrity test method and duration for the specified construction."],
  ["WDZB / WDZBN", "Combined performance references", "Can indicate LSZH with flame-retardant or combined LSZH, flame-retardant and fire-resistant requirements where specified."],
];

const structureRows = [
  ["Conductor", "Copper or aluminium conductor according to the base cable design."],
  ["Insulation", "PVC, XLPE or other confirmed insulation material depending on the product family."],
  ["Fire-resistant layer", "Applied where fire-resistant circuit integrity is required, with material and layer design confirmed by test scope."],
  ["Filling / bedding", "Used for multi-core or armoured construction where required by the cable design."],
  ["Armour", "Unarmoured, steel tape armour or steel wire armour selected according to installation requirements."],
  ["LSZH outer sheath", "A low-smoke, halogen-free sheath alone does not establish whether the insulation, fillers and other layers are halogen-free."],
];

const reviewRows = [
  ["Voltage rating", "Low voltage, building wire, control cable or project-specific medium voltage requirement."],
  ["Cable type or application", "Power cable, building wire, control cable, emergency circuit or other confirmed use case."],
  ["Conductor material and size", "Copper or aluminium conductor, core count and cross-section."],
  ["Armour requirement", "Unarmoured, STA, SWA or other confirmed mechanical protection requirement."],
  ["Outer sheath", "Material, colour, marking and route environment confirmed before quotation."],
  ["Documentation scope", "Required test report, inspection, packing, marking and project document scope reviewed before supply."],
  ["Quantity and destination", "Cable length, drum requirement, delivery destination and schedule."],
];

const applications = [
  ["Metro and railway facilities", "Cable requirements reviewed for transit stations, platforms, service routes and equipment rooms."],
  ["Hospitals and healthcare buildings", "Low-smoke or fire-resistant cable options for public building power and control routes."],
  ["Data centres and control rooms", "Cable routes where smoke control, power continuity or technical room requirements may apply."],
  ["Airports and transport hubs", "Public infrastructure routes where low-smoke or flame-retardant materials may be specified."],
  ["Shopping malls and public buildings", "Building power distribution routes with occupant safety and evacuation considerations."],
  ["Tunnels and basements", "Routes where smoke accumulation and evacuation conditions require careful cable selection."],
  ["Emergency lighting and alarm systems", "Fire-resistant circuit requirements reviewed according to the specified system design."],
  ["Critical power and control circuits", "Power and control routes where circuit integrity or low-smoke performance is requested."],
];

const faqs = [
  [
    "Is LSZH the same as fire-resistant?",
    "No. LSZH or LSOH describes low-smoke, halogen-free material behaviour. Fire-resistant cable focuses on circuit integrity under specified fire conditions.",
  ],
  [
    "Is flame-retardant the same as fire-resistant?",
    "No. Flame-retardant cable is reviewed to limit flame spread. Fire-resistant cable is reviewed to maintain circuit function under defined fire test conditions.",
  ],
  [
    "Can armoured power cables be supplied with LSZH sheath?",
    "Armoured cable designs can be reviewed with LSZH sheath requirements. Unarmoured, STA and SWA constructions should be confirmed separately.",
  ],
  [
    "What do WDZ, WDZN, ZR and NH generally refer to?",
    "They are Chinese model or performance references. Exact meaning depends on the base cable structure, material design and project testing requirements.",
  ],
  [
    "Can you supply LSZH cables for metro, hospitals or data centres?",
    "Project requirements for metro, healthcare, data centre and public building routes can be reviewed against the required cable structure, performance and document scope.",
  ],
  [
    "What information is needed for quotation?",
    "Please send voltage, cable type, conductor, cores, cross-section, LSZH, flame-retardant or fire-resistant requirement, armour, standard, route, quantity and destination.",
  ],
  [
    "Can LSZH requirements be applied to medium voltage cables?",
    "Medium voltage LSZH or fire-safe requirements can be reviewed per project. MV screening, armour, sheath and test scope must be confirmed separately.",
  ],
];

const relatedProducts = [
  ["LSZH vs Flame-Retardant vs Fire-Resistant Cable", "/resources/lszh-vs-flame-retardant-vs-fire-resistant-cable", "Need to distinguish LSZH, flame-retardant and fire-resistant requirements? Review the procurement guide."],
  ["Medium Voltage XLPE Cable Selection Guide", "/resources/medium-voltage-xlpe-cable-selection-guide", "How to confirm sheath and fire-safety requirements together with an MV cable design and RFQ."],
  ["Low Voltage Armoured Power Cables", "/products/low-voltage-armoured-power-cables", "STA and SWA power cable structures that can be reviewed with LSZH or fire-safe requirements."],
  ["Medium Voltage Power Cables", "/products/medium-voltage-xlpe-power-cables", "MV cable requirements reviewed separately for voltage class, screen design, sheath and testing scope."],
  ["Building Wires & Flexible Cables", "/products/building-wires-flexible-cables", "Building wire options for indoor distribution, lighting and panel wiring projects."],
  ["Contact Huanyu Cable", "/contact", "Send your route, structure, safety-performance and document requirements for specification review."],
];

export function LszhFireSafeProductPage() {
  return (
    <>
      <section className={`product-detail-hero xlpe-product-hero ${guide.hero}`}>
        <div className={`container product-detail-grid ${guide.heroGrid}`}>
          <div>
            <Link className="back-link" href="/products">Back to all products</Link>
            <span className="eyebrow light">Materials and fire tests</span>
            <h1>LSZH & <span className={guide.unit}>Fire-safe</span> Cables</h1>
            <p>Which rated voltage and fire tests does your project specify? If the circuit must keep operating during a fire, include the test method and required duration.</p>
            <p className={guide.example}><strong>RFQ example</strong> <span>4C × 6 mm²</span> · <span>Cu/MICA/XLPE/LSHF</span></p>
            <div className="hero-actions">
              <Link className="button" href="#inquiry" data-ga-event="rfq_click" data-ga-cta-location="product_hero" data-ga-product-slug="lszh-fire-safe-cables">Share fire test requirements</Link>
              <Link className="button button-ghost" href="#performance-types">Compare fire performance</Link>
            </div>
            <p className={guide.scope}>Finished LSZH power cables, armoured power cables, building wires and control cables, together with fire-resistant cable designs, are reviewed against the required route, construction and project specification.</p>
          </div>
          <figure className={`${guide.photo} ${guide.rangePhoto}`}>
            <Image src={lszhImages.hero} alt="LSZH and fire-safe cable range" width={1200} height={900} sizes="(max-width: 560px) 95vw, 520px" priority />
            <figcaption>Representative cable constructions. Confirm the materials and fire tests for each cable on your schedule.</figcaption>
          </figure>
        </div>
      </section>

      <section className={`section ${guide.selection}`} id="performance-types">
        <div className="container">
          <span className="eyebrow">Reading the specification</span>
          <h2>LSZH, flame retardance and fire resistance</h2>
          <div className={guide.reading}>
            <h3>What does <span>Cu/MICA/XLPE/LSHF</span> mean?</h3>
            <p>This example specifies a copper conductor, a mica layer and XLPE insulation. LSHF and LSZH refer to low-smoke, halogen-free requirements. The marking alone does not establish how long the circuit will operate during a fire.</p>
          </div>
          <div className={guide.catalogue}>
            <h3>What does N2XH tell you?</h3>
            <p>In this European catalogue example, N2XH identifies a halogen-free power cable. Check the specified fire tests separately.</p>
            <small>Source — HELUKABEL N2XH data sheet.</small>
          </div>
          <dl className={guide.fireChecks}>
            {requirementTypes.map(([title, question]) => (
              <div key={title}><dt>{title}</dt><dd>{question}</dd></div>
            ))}
          </dl>
          <p>These references help identify the requested tests. Please send the relevant clause so we can check the required evidence for your cable design.</p>
          <div className={guide.routes}>
            <a href="#inquiry">Share fire test requirements</a>
            <Link className="related-guide-link" href="/resources/lszh-vs-flame-retardant-vs-fire-resistant-cable">Compare LSZH, flame retardance and fire resistance</Link>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Product family scope</span>
              <h2>LSZH and fire-safe options across cable families</h2>
            </div>
            <p>This page covers finished cable products and cable design review, not raw LSZH compound supply. Check the base construction for <Link className={guide.inlineLink} href="/products/low-voltage-xlpe-power-cables">LV power cables</Link>, <Link className={guide.inlineLink} href="/products/building-wires-flexible-cables">building wires</Link> or <Link className={guide.inlineLink} href="/products/control-instrumentation-cables">control cables</Link> before specifying the required tests.</p>
          </div>
          <p className={guide.notice}>For a 600/1000 V armoured power cable specified to BS 6724 or BS 7846, keep the exact standard and edition on your enquiry. BS 7846 includes fire resistance requirements. A low-smoke designation alone does not establish circuit integrity.</p>
          <div className="xlpe-model-grid lszh-type-grid">
            {productFamilies.map(([title, text]) => (
              <article key={title}>
                <span>Project review</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section product-detail-section">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Model references</span>
            <h2>Typical Chinese model references and performance meaning</h2>
          </div>
          <div className="product-section-grid product-section-grid-wide">
            <div className="product-section-main">
              <div className="xlpe-table-wrap">
                <table className={`xlpe-table lszh-model-table ${guide.fireTable}`}>
                  <thead>
                    <tr>
                      <th>Reference</th>
                      <th>General meaning</th>
                      <th>Project review note</th>
                    </tr>
                  </thead>
                  <tbody>
                    {referenceRows.map(([model, meaning, note]) => (
                      <tr key={model}>
                        <td>{model}</td>
                        <td>{meaning}</td>
                        <td>{note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="review-note">
                N2XH, LS, LSHF or MICA alone cannot establish a WDZ or WDZN designation. Confirm the construction, test category and duration separately. Ask for the test report covering the specified cable. <Link className={guide.inlineLink} href="/resources/cable-standards-vs-certifications">Check what a standard or certificate covers</Link>.
              </div>
            </div>
            <aside className="product-section-visuals xlpe-image-stack product-compact-stack final-refined-stack">
              <Image src={lszhImages.comparison} alt="WDZ and WDZB LSZH cable reference comparison" width={1200} height={900} sizes="(max-width: 980px) 100vw, 46vw" />
              <Image src={lszhImages.fireResistant} alt="Fire-resistant NH cable options for specification review" width={1200} height={900} sizes="(max-width: 980px) 100vw, 46vw" />
            </aside>
          </div>
        </div>
      </section>

      <section className="section product-detail-section">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Typical construction</span>
            <h2>Common layers reviewed for LSZH and fire-safe cable designs</h2>
          </div>
          <div className="product-section-grid">
            <div className="product-section-main">
              <div className="xlpe-table-wrap">
                <table className={`xlpe-table lszh-model-table ${guide.fireTable}`}>
                  <thead>
                    <tr>
                      <th>Layer</th>
                      <th>Specification review scope</th>
                    </tr>
                  </thead>
                  <tbody>
                    {structureRows.map(([layer, scope]) => (
                      <tr key={layer}>
                        <td>{layer}</td>
                        <td>{scope}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="review-note">
                Exact layer design, fire barrier material, sheath compound and test scope are confirmed according to the project specification.
              </div>
            </div>
            <aside className="product-section-visuals">
              <figure className="xlpe-feature-image product-compact-feature">
                <Image src={lszhImages.wdzn} alt="Representative LSZH fire-resistant cable structure for project review" width={1200} height={900} sizes="(max-width: 980px) 100vw, 34vw" />
              </figure>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Applications</span>
              <h2>Project environments where LSZH or fire-safe cables are commonly reviewed</h2>
            </div>
          </div>
          <div className="application-grid lszh-application-grid">
            {applications.map(([title, text], index) => (
              <article key={title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section product-detail-section">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Inquiry parameters</span>
            <h2>Typical parameters for LSZH / fire-safe cable review</h2>
          </div>
          <div className="product-section-grid">
            <div className="product-section-main">
              <div className="spec-table xlpe-spec-table">
                {reviewRows.map(([label, value]) => (
                  <div key={label}>
                    <strong>{label}</strong>
                    <span>{value}</span>
                  </div>
                ))}
              </div>
            </div>
            <aside className="product-section-visuals">
              <figure className="xlpe-feature-image product-compact-feature final-refined-feature">
                <Image src={lszhImages.wdzbn} alt="Representative combined LSZH flame-retardant fire-resistant cable option" width={1200} height={900} sizes="(max-width: 980px) 100vw, 34vw" />
              </figure>
            </aside>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FAQ</span>
              <h2>LSZH and fire-safe cable questions for project buyers</h2>
            </div>
          </div>
          <div className="xlpe-overview-grid">
            {faqs.map(([question, answer]) => (
              <article className="xlpe-info-card" key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Related products</span>
              <h2>Related cable families and buyer guidance</h2>
            </div>
          </div>
          <div className="model-link-list">
            {relatedProducts.map(([title, href, note]) => (
              <Link className={`model-link-card${href === "/resources/lszh-vs-flame-retardant-vs-fire-resistant-cable" ? " related-guide-link" : ""}`} href={href} key={title}>
                <strong>{title}</strong>
                <span>{note}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={`section quote-section ${guide.inquiry}`} id="inquiry">
        <div className="container quote-grid">
          <div>
            <span className="eyebrow light">LSZH and fire-safe cable enquiry</span>
            <h2>Share your fire test requirements</h2>
            <p>Please include the rated voltage, cable size and any mandatory fire test references. If a test report is required, tell us which cable construction it must cover.</p>
            <p>Paste the key specification line here. Keep your message under 5,000 characters. For longer schedules or attachments, email the original file.</p>
            <TrackedLink href={`mailto:${site.email}`} eventName="email_click" eventParameters={{ product_slug: "lszh-fire-safe-cables" }}>{site.email}</TrackedLink>
          </div>
          <InquiryForm compact />
        </div>
      </section>
    </>
  );
}
