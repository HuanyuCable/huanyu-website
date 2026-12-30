import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { TrackedLink } from "@/components/TrackedLink";
import { site } from "@/lib/site";
import guide from "./PowerCableSelection.module.css";

const mvImages = {
  hero: "/images/products/medium-voltage-xlpe/mv-xlpe-hero.png",
  angled: "/images/products/medium-voltage-xlpe/mv-xlpe-angled-closeup.png",
  structure: "/images/products/final-refined/mv-detail-construction-clean.webp",
  brochure: "/images/products/medium-voltage-xlpe/mv-xlpe-overview-brochure.png",
  armoured: "/images/products/medium-voltage-xlpe/mv-xlpe-armoured-option.png",
};

const productTypes = [
  [
    "YJV / YJY",
    "Unarmoured MV cable",
    "XLPE insulated, PVC or PE sheathed medium voltage power cable for protected fixed installations where additional mechanical protection is not required.",
  ],
  [
    "YJV22 / YJV23",
    "STA MV cable",
    "Steel tape armoured medium voltage power cable for applicable multicore constructions requiring radial mechanical protection, with PVC or PE sheath options.",
  ],
  [
    "YJV32 / YJV33",
    "SWA MV cable",
    "Steel wire armoured medium voltage power cable for applicable multicore constructions requiring higher mechanical or tensile protection, subject to route and circuit design.",
  ],
  [
    "Project-specific designs",
    "Project-specific review",
    "Conductor material, screen design, sheath material, flame-retardant or LSZH requirements can be reviewed against confirmed specifications.",
  ],
];

const constructionRows = [
  ["Conductor", "Compacted copper or aluminum conductor, subject to project requirements."],
  ["Conductor screen", "Extruded semi-conductive layer."],
  ["Insulation", "XLPE insulation for medium voltage power distribution."],
  ["Insulation screen", "Extruded semi-conductive layer."],
  ["Metallic screen", "Copper tape screen or other confirmed metallic screen design. Copper tape or copper wire screen (CWS)? Include the specified screen construction and area, if known. If the design is open, send the project requirements for review."],
  ["Filling / bedding", "Fillers, wrapping and bedding applied for multi-core or armoured construction where required."],
  ["Armour", "Unarmoured, steel tape armoured or steel wire armoured construction according to installation conditions."],
  ["Outer sheath", "PVC or PE outer sheath, with flame-retardant or LSZH options reviewed per project."],
];

const specificationRows = [
  ["Rated voltage", "Typical classes include 3.6/6 kV, 6/10 kV, 8.7/15 kV, 12/20 kV, 18/30 kV, 21/35 kV and 26/35 kV, subject to confirmed project specifications."],
  ["Typical cable types", "YJV, YJY, YJV22, YJV23, YJV32 and YJV33 medium voltage cable designs."],
  ["Conductor material", "Copper or aluminum conductor options reviewed according to project requirements."],
  ["Number of cores", "Single-core or three-core designs, subject to voltage class, route design and confirmed specification."],
  ["Insulation and screens", "XLPE insulation with conductor screen, insulation screen and metallic screen according to confirmed design."],
  ["Armour option", "Unarmoured, steel tape armour or steel wire armour selected according to installation conditions. For single-core AC circuits, the armour material needs a separate review. Please include any non-magnetic armour requirement."],
  ["Outer sheath", "PVC or PE sheath, with project-specific flame-retardant or LSZH options available for review."],
  ["Typical installation", "Underground duct, cable trench, cable tray, substation connection or direct-burial route where the cable design is properly selected."],
  ["Specification review", "Relevant GB/T and IEC-based requirements can be reviewed against the confirmed cable design, voltage class, structure and testing scope. IEC 60502-2 covers rated voltages up to 30 kV (Uₘ = 36 kV). The 36 kV value alone does not establish compliance."],
];

const armourGuidance = [
  ["Unarmoured MV cables", "For protected routes such as ducts, trays or controlled installation environments."],
  ["STA MV cables", "For projects requiring steel tape armour and radial mechanical protection."],
  ["SWA MV cables", "For projects requiring steel wire armour or higher mechanical and tensile protection, subject to route design."],
];

const applications = [
  ["Utility distribution networks", "Medium voltage cable supply for project-based utility distribution routes."],
  ["Industrial substations", "Power cable connections for transformers, switchgear and substation equipment."],
  ["Industrial park power supply", "Fixed MV power distribution for factories, plants and industrial parks."],
  ["Commercial infrastructure", "Medium voltage cable for large buildings, campuses and public infrastructure."],
  ["Renewable energy connection", "Grid-connection cable requirements reviewed according to project specifications."],
  ["Large facility power systems", "Power distribution for data centers, large facilities and critical infrastructure projects."],
];

const qualityItems = [
  "Conductor resistance checks.",
  "Voltage test according to agreed requirements.",
  "Partial discharge test where applicable.",
  "Insulation and sheath dimensional checks.",
  "Screen and armour construction checks.",
  "Packing, marking and documentation review.",
];

const faqs = [
  [
    "What voltage range do your medium voltage power cables cover?",
    "Huanyu Cable reviews MV cable requirements from 3.6/6 kV up to 35 kV classes, including common 6/10 kV, 8.7/15 kV, 12/20 kV, 18/30 kV, 21/35 kV and 26/35 kV projects.",
  ],
  [
    "What is the difference between YJV, YJV22 and YJV32 medium voltage cables?",
    "YJV or YJY are unarmoured XLPE insulated MV cables. YJV22 and YJV23 use steel tape armour. YJV32 and YJV33 use steel wire armour.",
  ],
  [
    "Can you supply both copper and aluminum conductor MV cables?",
    "Copper and aluminum conductor options can be reviewed per project, based on voltage class, conductor size, route design and confirmed specifications.",
  ],
  [
    "Can Huanyu Cable manufacture MV cables according to IEC-based project specifications?",
    "IEC-based medium voltage cable requirements can be reviewed project by project against the confirmed cable design, testing scope and documentation requirements.",
  ],
  [
    "How should I choose between unarmoured, STA and SWA MV cables?",
    "The selection depends on installation route, mechanical protection, pulling conditions and project specification. Unarmoured, STA and SWA designs should be confirmed before quotation.",
  ],
  [
    "Can flame-retardant or LSZH sheath options be reviewed for MV cables?",
    "Flame-retardant or LSZH sheath requirements can be reviewed where the project specifies fire-safety or smoke-performance requirements for the MV cable route.",
  ],
  [
    "What information should I provide for a medium voltage cable inquiry?",
    "Please send voltage class, cable type, conductor material, cores, cross-section, armour, sheath, standard, quantity and installation environment.",
  ],
];

const relatedProducts = [
  ["Medium Voltage XLPE Cable Selection Guide", "/resources/medium-voltage-xlpe-cable-selection-guide", "Buyer guidance for confirming voltage class, cores, conductor, screens, armour, sheath and RFQ scope."],
  ["Low Voltage Armoured Power Cables", "/products/low-voltage-armoured-power-cables", "STA and SWA low-voltage power cable options for underground and industrial distribution."],
  ["Low Voltage XLPE Power Cables", "/products/low-voltage-xlpe-power-cables", "YJV, YJY, YJLV and related XLPE insulated power cable families."],
  ["LSZH & Fire-safe Cables", "/products/lszh-fire-safe-cables", "Low-smoke, flame-retardant and fire-resistant cable options reviewed per project."],
  ["Overhead Line Products", "/products/overhead-insulated-cables", "Insulated overhead cables and bare overhead conductor options for line projects."],
];

function ApplicationCards() {
  return (
    <div className="application-grid xlpe-four-card-grid">
      {applications.map(([title, text], index) => (
        <article key={title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <h3>{title}</h3>
          <p>{text}</p>
        </article>
      ))}
    </div>
  );
}

export function MediumVoltageXlpeProductPage() {
  return (
    <>
      <section className={`product-detail-hero xlpe-product-hero ${guide.hero}`}>
        <div className={`container product-detail-grid ${guide.heroGrid}`}>
          <div>
            <Link className="back-link" href="/products">← All products</Link>
            <span className="eyebrow light">Cable rating and core arrangement</span>
            <h1>Medium Voltage XLPE Power Cables</h1>
            <p>Does your schedule give the system voltage or the cable rating? Send the voltage exactly as written, along with any screen requirements.</p>
            <a href="#three-core" className={guide.jump}>Check the core count <span>3 × 185 mm² ↓</span></a>
            <div className="hero-actions">
              <Link className="button" href="#inquiry" data-ga-event="rfq_click" data-ga-cta-location="product_hero" data-ga-product-slug="medium-voltage-xlpe-power-cables">Request MV Cable Quote</Link>
              <Link className="button button-ghost" href="#specifications">View Specifications</Link>
            </div>
            <p className={guide.scope}>Huanyu Cable manufactures medium voltage XLPE power cables from 3.6/6 kV up to 26/35 kV for substations, industrial facilities, utility distribution and infrastructure projects. Copper and aluminium conductor, unarmoured, STA and SWA constructions are reviewed against IEC 60502-2 within its applicable voltage scope, applicable GB/T requirements or the confirmed project specification.</p>
          </div>
          <figure className={guide.photo}>
            <Image src={mvImages.hero} alt="Three-core medium voltage cable marked 8.7/15 kV 3×300" width={1254} height={1254} sizes="(max-width: 560px) 95vw, 520px" priority />
            <figcaption>The cable shown is marked 3×300. The RFQ example below uses <span>3 × 185 mm²</span>.</figcaption>
          </figure>
        </div>
      </section>

      <section className={`section ${guide.selection}`}>
        <div className="container">
          <span className="eyebrow">Voltage identification</span>
          <h2>Which voltage do you have?</h2>
          <div className={guide.pair}>
            <article>
              <h3>I know the system voltage</h3>
              <p className={guide.line}><span>11 kV system</span> or <span>33 kV network</span></p>
              <p>Ask for the cable rating specified for the project. The network voltage alone cannot determine it. Share the utility specification, maximum system voltage and earthing arrangement if available.</p>
              <p>Does the BOQ just say “15 kV”? Send the line with its column heading so we can check whether it refers to the network or the cable rating. <Link className={guide.inlineLink} href="/resources/11kv-15kv-33kv-cable-voltage-ratings">Read voltage ratings on a tender</Link>.</p>
            </article>
            <article>
              <h3>I have a cable rating</h3>
              <p className={guide.line}><span>8.7/15 kV</span> · <span>3 × 185 mm²</span></p>
              <p>Confirm the conductor and insulation materials. Include the screen material and cross-section, then any armour and outer sheath requirements.</p>
              <p><strong>Tender example · 19/33 (36) kV armoured cable to BS 6622</strong> Keep the full rating and the specified edition. If alternatives are permitted, a 26/35 kV proposal needs a separate technical comparison and project approval.</p>
            </article>
          </div>
          <div className={guide.catalogue}>
            <h3>Does your schedule say 3 × 185/25?</h3>
            <p>Send the column heading with the entry. If “/25” denotes a 25 mm² metallic screen, confirm whether it applies to each core or to the whole cable. <Link href="/resources/copper-tape-vs-copper-wire-screen-mv-cables">Compare copper tape and wire screens</Link>.</p>
          </div>
          <div className={guide.catalogue}>
            <h3 id="mv-markings">N2XSY or NA2XSY?</h3>
            <p>In these screened medium-voltage cable examples, <strong>N2XSY</strong> has a copper conductor and <strong>NA2XSY</strong> has an aluminium conductor. Please include the rated voltage, metallic screen material and screen cross-section.</p>
            <p><strong>Does the marking read N2XY?</strong> The catalogue lists this as a <Link href="/products/low-voltage-xlpe-power-cables">0.6/1 kV cable</Link>. Check the voltage and screen requirements in your original specification.</p>
            <small>European catalogue examples from HELUKABEL.</small>
          </div>
          <div className={guide.cores}>
            <h3 id="three-core">How many cables and how many cores?</h3>
            <dl>
              <div><dt>3 × 1C × 185 mm²</dt><dd>Three single-core cables, each with one 185 mm² conductor.</dd></div>
              <div><dt>1 × 3C × 185 mm²</dt><dd>One three-core cable with three 185 mm² conductors.</dd></div>
            </dl>
            <p>Neither line gives a length. How long should each cable be?</p>
          </div>
          <div className={guide.routes}>
            <a href="#inquiry">Send your cable schedule</a>
            <Link href="/resources/how-to-identify-cable-specifications#regional-cable-designations">Check a regional cable code</Link>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Product range</span>
              <h2>Typical medium voltage cable types</h2>
            </div>
            <p>Huanyu Cable supplies medium voltage XLPE power cables for distribution networks, substations, industrial plants, renewable energy grid-connection projects and large facilities.</p>
          </div>
          <p>These Chinese model references illustrate construction types. Confirm the voltage class, installation route, screens, sheath, applicable standard, tests and documents for each project. Final construction is confirmed against the project specification before quotation.</p>
          <div className="xlpe-model-grid">
            {productTypes.map(([model, title, text]) => (
              <article key={model}>
                <span>{model}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={`section product-detail-section ${guide.target}`} id="cable-construction">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Typical construction</span>
            <h2>Screened XLPE cable structure for medium voltage systems</h2>
          </div>
          <div className="product-section-grid product-section-grid-wide">
            <div className="product-section-main">
              <div className="xlpe-table-wrap">
                <table className={`xlpe-table ${guide.table}`}>
                  <thead>
                    <tr>
                      <th scope="col">Layer</th>
                      <th scope="col">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {constructionRows.map(([layer, description]) => (
                      <tr key={layer}>
                        <td>{layer}</td>
                        <td>{description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="review-note">
                The metallic screen is part of the electrical design. Armour provides mechanical protection. Confirm each layer separately, including the screen material and cross-section.
              </div>
            </div>
            <aside className="product-section-visuals xlpe-image-stack mv-image-stack">
              <figure className={guide.screen}>
                <div className="mv-visual-card mv-structure-card final-refined-media">
                  <Image src={mvImages.structure} alt="MV cable layers showing copper tape screens around the individual insulated cores" width={1200} height={900} sizes="(max-width: 980px) 100vw, 46vw" />
                </div>
                <figcaption>The copper tape shown is the metallic screen. No separate armour layer is shown.</figcaption>
              </figure>
              <figure className={`mv-visual-card mv-product-card ${guide.detail}`}>
                <Image src={mvImages.angled} alt="Close-up of medium voltage XLPE power cable" width={1200} height={1200} sizes="(max-width: 980px) 100vw, 46vw" />
              </figure>
            </aside>
          </div>
        </div>
      </section>

      <section className={`section section-muted ${guide.target}`} id="specifications">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Voltage and specification review</span>
              <h2>Typical parameters for MV cable specification</h2>
            </div>
            <p>These parameters are for specification review and should be confirmed with the required cable design, installation environment and documentation requirements.</p>
          </div>
          <div className="xlpe-table-wrap">
            <table className={`xlpe-table ${guide.table}`}>
              <thead>
                <tr>
                  <th scope="col">Item</th>
                  <th scope="col">Typical project review scope</th>
                </tr>
              </thead>
              <tbody>
                {specificationRows.map(([item, scope]) => (
                  <tr key={item}>
                    <td>{item}</td>
                    <td>{scope}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="review-note">
            <strong>RFQ Essentials</strong>
            <ul className="detail-list">
              <li>System voltage and cable designation</li>
              <li>Single-core or three-core construction</li>
              <li>Conductor material and cross-section</li>
              <li>Conductor screen, insulation screen and metallic screen requirements</li>
              <li>Armour requirement, reviewed against core configuration and circuit conditions</li>
              <li>Outer sheath, cable length and packing</li>
              <li>Required tests, standards and delivery documents</li>
            </ul>
            <p>Need help confirming a project voltage designation, armour or test-document requirement?</p>
            <p><Link className="text-link related-guide-link" href="/resources/medium-voltage-xlpe-cable-selection-guide#mv-rfq-template"><strong>View the medium-voltage RFQ template</strong><span aria-hidden="true">→</span></Link></p>
            <p>For a project file or BOQ, <TrackedLink className="text-link" href={`mailto:${site.email}`} eventName="email_click" eventParameters={{ product_slug: "medium-voltage-xlpe-power-cables" }}>Email BOQ / Specs <span>-&gt;</span></TrackedLink></p>
          </div>
          <div className="review-note">
            Manufactured according to confirmed project specifications and applicable GB/T or IEC-based requirements. Third-party inspection or testing can be discussed when required by the project.
          </div>
        </div>
      </section>

      <section className="section product-detail-section">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Armour selection</span>
            <h2>Choose unarmoured, STA or SWA cable by installation route</h2>
          </div>
          <div className="product-section-grid">
            <div className="product-section-main">
              <div className="xlpe-overview-grid xlpe-two-note-grid">
                {armourGuidance.map(([title, text]) => (
                  <article className="xlpe-info-card" key={title}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </article>
                ))}
              </div>
            </div>
            <aside className="product-section-visuals">
              <figure className={`xlpe-feature-image mv-feature-image ${guide.detail}`}>
                <Image src={mvImages.armoured} alt="Armoured medium voltage XLPE power cable option" width={1200} height={1200} sizes="(max-width: 980px) 100vw, 34vw" />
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
              <h2>Medium voltage cable for substations and industrial power distribution</h2>
            </div>
          </div>
          <ApplicationCards />
        </div>
      </section>

      <section className="section product-detail-section">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Quality and documentation support</span>
            <h2>Testing and records reviewed against confirmed requirements</h2>
          </div>
          <div className="product-section-grid">
            <div className="product-section-main">
              <p className="lead">
                Routine electrical tests, dimensional checks and documentation support can be provided according to confirmed project requirements and agreed testing scope.
              </p>
              <ul className="xlpe-configuration-list">
                {qualityItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <aside className="product-section-visuals">
              <figure className={`xlpe-feature-image mv-feature-image ${guide.detail}`}>
                <Image src={mvImages.brochure} alt="Medium voltage cable documentation and product overview" width={1200} height={1200} sizes="(max-width: 980px) 100vw, 34vw" />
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
              <h2>Medium voltage cable questions for project buyers</h2>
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
              <h2>Related cable families and selection guidance</h2>
            </div>
          </div>
          <div className="model-link-list">
            {relatedProducts.map(([title, href, note]) => (
              <Link className="model-link-card" href={href} key={title}>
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
            <span className="eyebrow light">Medium voltage cable inquiry</span>
            <h2>Send your MV cable requirements for specification review.</h2>
            <p>Keep the original voltage designation and include the conductor and screen requirements. Add the core sizes, armour, sheath, standard, quantity and installation details if available.</p>
            <p>Paste the key specification line here (up to 5,000 characters). For longer schedules or attachments, email the original file.</p>
            <TrackedLink href={`mailto:${site.email}`} eventName="email_click" eventParameters={{ product_slug: "medium-voltage-xlpe-power-cables" }}>{site.email}</TrackedLink>
          </div>
          <InquiryForm compact />
        </div>
      </section>
    </>
  );
}
