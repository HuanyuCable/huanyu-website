import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { TrackedLink } from "@/components/TrackedLink";
import { site } from "@/lib/site";
import type { ReactNode } from "react";
import guide from "./PowerCableSelection.module.css";

const yjv22Images = {
  hero: "/images/products/low-voltage-xlpe/yjv22-yjv23-hero.png",
  angled: "/images/products/low-voltage-xlpe/yjv23-angled-closeup.png",
  structure: "/images/products/low-voltage-xlpe/yjv22-yjv23-structure-comparison.png",
  marking: "/images/products/low-voltage-xlpe/yjv22-sheath-marking-detail.png",
};

const familyImages = {
  hero: "/images/products/low-voltage-xlpe/xlpe-family-hero-yjv-yjy-yjlv-yjlv22.png",
  unarmoured: "/images/products/low-voltage-xlpe/xlpe-unarmoured-yjv-yjy-yjlv.png",
  yjlv22: "/images/products/low-voltage-xlpe/yjlv22-armoured-aluminium-closeup.png",
};

type Specification = [label: string, value: ReactNode];

const yjv22Specs: Specification[] = [
  ["Rated Voltage", "0.6/1 kV"],
  ["Conductor", "Copper"],
  ["Insulation", "XLPE"],
  ["Armour", "Steel tape armour"],
  ["Inner Sheath", "PVC inner sheath / bedding"],
  ["Outer Sheath", "PVC for YJV22; PE for YJV23"],
  ["Core Number", "Single-core, 2-core, 3-core, 4-core, 5-core, and multi-core with reduced neutral / earth conductor options"],
  ["Cross-sectional Area", "Typical configurations include 3 × 70 mm² + 1 × 35 mm², 3 × 120 mm² + 1 × 70 mm² and 4 × 50 mm². Additional sizes can be reviewed against the project requirement."],
  ["Standards", "GB/T 12706.1, IEC 60502-1, IEC 60228"],
  ["Frequency", "50 Hz"],
  ["Installation", "Indoor, outdoor, tunnel, cable trench, duct and underground fixed installation"],
];

const familySpecs: Specification[] = [
  ["Rated Voltage", "0.6/1 kV"],
  ["Conductor", "Copper or aluminium, solid or stranded depending on size and standard requirement"],
  ["Insulation", "XLPE"],
  ["Outer Sheath", "PVC for YJV / YJLV / YJLV22; PE for YJY"],
  ["Armour", "Unarmoured for YJV, YJY and YJLV; steel tape armoured for YJLV22"],
  ["Core Number", "Single-core, 2-core, 3-core, 4-core, 5-core, and multi-core with reduced neutral or earth conductor options"],
  ["Cross-sectional Area", "Typical examples include 2 × 4 mm², 3 × 25 + 1 × 16 mm², 3 × 70 + 1 × 35 mm², 4 × 50 mm² and 5 × 120 mm². Additional sizes can be reviewed against the project requirement."],
  ["Standards", "GB/T 12706.1, IEC 60502-1, IEC 60228"],
  ["Installation", "Indoor, outdoor, cable trench, duct, tunnel and underground fixed installation depending on cable structure"],
  ["Optional Variants", <>For flame-retardant, LSZH or fire-resistant variants, <Link className={guide.inlineLink} href="/products/lszh-fire-safe-cables#performance-types">check the material and fire test requirements</Link>.</>],
];

const constructionItems = [
  "Copper conductor",
  "XLPE insulation",
  "Filler / bedding",
  "Inner sheath",
  "Steel tape armour",
  "Outer sheath",
];

const yjv22Applications = [
  ["Power Distribution", "Suitable for fixed low-voltage power transmission and distribution systems."],
  ["Underground & Cable Trench Installation", "Ideal for installation routes requiring additional mechanical protection."],
  ["Industrial & Infrastructure Projects", "Used in buildings, industrial plants, utilities and infrastructure power systems."],
];

const familyApplications = [
  ["Building & Facility Distribution", "Suitable for fixed low-voltage power distribution in buildings, commercial facilities and industrial workshops."],
  ["Industrial Installation", "Used in cable trench, duct, indoor and outdoor fixed installations where reliable low-voltage power delivery is required."],
  ["Projects Requiring Mechanical Protection", "YJLV22 provides additional mechanical protection for underground or protected route installation compared with unarmoured cable types."],
];

function ProductHero({
  eyebrow,
  title,
  description,
  badges,
  schedule,
  image,
  imageAlt,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
  productSlug,
}: {
  eyebrow: string;
  title: string;
  description: string;
  badges?: string[];
  schedule?: { question: string; example: ReactNode };
  image: string;
  imageAlt: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref: string;
  secondaryLabel: string;
  productSlug: string;
}) {
  return (
    <section className={`product-detail-hero xlpe-product-hero${schedule ? " " + guide.hero : ""}`}>
      <div className={`container product-detail-grid${schedule ? " " + guide.heroGrid : ""}`}>
        <div>
          <Link className="back-link" href="/products">Back to all products</Link>
          <span className="eyebrow light">{eyebrow}</span>
          <h1>{title}</h1>
          {schedule ? (
            <>
              <p>{schedule.question}</p>
              <p className={guide.example}><strong>RFQ example</strong> {schedule.example}</p>
            </>
          ) : (
            <>
              <p>{description}</p>
              <div className="xlpe-hero-badges">
                {badges?.map((badge) => <span key={badge}>{badge}</span>)}
              </div>
            </>
          )}
          <div className="hero-actions">
            <Link className="button" href={primaryHref} data-ga-event={primaryHref === "#inquiry" ? "rfq_click" : undefined} data-ga-cta-location={primaryHref === "#inquiry" ? "product_hero" : undefined} data-ga-product-slug={primaryHref === "#inquiry" ? productSlug : undefined}>{primaryLabel}</Link>
            <Link className="button button-ghost" href={secondaryHref} data-ga-event={secondaryHref === "#inquiry" ? "rfq_click" : undefined} data-ga-cta-location={secondaryHref === "#inquiry" ? "product_hero" : undefined} data-ga-product-slug={secondaryHref === "#inquiry" ? productSlug : undefined}>{secondaryLabel}</Link>
          </div>
          {schedule && <p className={guide.scope}>{description}</p>}
        </div>
        {schedule ? (
          <figure className={guide.photo}>
            <Image src={image} alt={imageAlt} width={1254} height={1254} sizes="(max-width: 560px) 95vw, 520px" priority />
            <figcaption>YJV, YJY and YJLV are shown alongside the steel tape armoured YJLV22. The RFQ example is separate.</figcaption>
          </figure>
        ) : (
          <div>
            <div className="product-detail-image xlpe-hero-image">
              <Image src={image} alt={imageAlt} width={1200} height={900} sizes="(max-width: 980px) 100vw, 45vw" priority />
            </div>
            <p className="product-image-note">Representative product image for structure and quotation discussion. Final construction is confirmed against the applicable specification before quotation.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function SpecTable({ rows }: { rows: Specification[] }) {
  return (
    <div className="spec-table xlpe-spec-table">
      {rows.map(([label, value]) => (
        <div key={label}>
          <strong>{label}</strong>
          <span>{value}</span>
        </div>
      ))}
    </div>
  );
}

function ApplicationCards({ applications }: { applications: string[][] }) {
  return (
    <div className="three-column-list xlpe-application-cards">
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

function InquirySection({ children }: { children?: ReactNode }) {
  return (
    <section className={`section quote-section${children ? " " + guide.inquiry : ""}`} id="inquiry">
      <div className="container quote-grid">
        <div>
          <span className="eyebrow light">Quotation review</span>
          <h2>{children ? "Send your LV cable list" : "Send the model, size and project requirement for review."}</h2>
          {children}
          <p>Huanyu Cable will confirm available construction, standard, quantity and document requirements before quotation.</p>
        </div>
        <InquiryForm compact />
      </div>
    </section>
  );
}

export function Yjv22Yjv23ProductPage() {
  return (
    <>
      <ProductHero
        eyebrow="Low Voltage XLPE Power Cables"
        title="YJV22 / YJV23 XLPE Insulated Steel Tape Armoured Power Cables"
        description="0.6/1 kV low-voltage power cables with copper conductors, XLPE insulation and steel tape armour, designed for fixed power transmission and distribution systems requiring mechanical protection."
        badges={["0.6/1 kV", "XLPE Insulation", "Steel Tape Armour", "PVC / PE Sheath"]}
        image={yjv22Images.hero}
        imageAlt="YJV22 and YJV23 steel tape armoured XLPE power cables"
        primaryHref="#inquiry"
        primaryLabel="Request Quote"
        secondaryHref="#specifications"
        secondaryLabel="View Specifications"
        productSlug="yjv22-yjv23-xlpe-armoured-power-cables"
      />

      <section className="section">
        <div className="container xlpe-overview-grid">
          <article className="xlpe-info-card">
            <span className="eyebrow">Product overview</span>
            <h2>Fixed low-voltage distribution with mechanical protection</h2>
            <p>
              YJV22 and YJV23 are Chinese model references for low-voltage XLPE insulated steel tape armoured power cables for AC power lines with rated voltage up to 0.6/1 kV. They are used for transmitting electrical power in fixed installations where the cable requires additional mechanical protection. Final cable construction, applicable standard and project designation should be confirmed against the buyer&apos;s specification.
            </p>
          </article>
          <article className="xlpe-info-card">
            <span className="eyebrow">Representative specification</span>
            <h2>YJV22 0.6/1 kV 3 × 70 mm² + 1 × 35 mm²</h2>
            <p>
              This means three main phase cores with 70 mm² nominal cross-section and one smaller neutral or protective core with 35 mm² nominal cross-section.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">YJV22 vs YJV23</span>
              <h2>Same core structure, different outer sheath material.</h2>
            </div>
          </div>
          <div className="xlpe-table-wrap">
            <table className="xlpe-table">
              <thead>
                <tr>
                  <th>Type</th>
                  <th>Recommended English Name</th>
                  <th>Typical Structure</th>
                  <th>Main Difference</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>YJV22</td>
                  <td>XLPE Insulated Steel Tape Armoured PVC Sheathed Power Cable</td>
                  <td>Copper conductor / XLPE insulation / filler / PVC inner sheath / steel tape armour / PVC outer sheath</td>
                  <td>PVC outer sheath, suitable for general fixed power distribution and underground or cable trench installations.</td>
                </tr>
                <tr>
                  <td>YJV23</td>
                  <td>XLPE Insulated Steel Tape Armoured PE Sheathed Power Cable</td>
                  <td>Copper conductor / XLPE insulation / filler / PVC inner sheath / steel tape armour / PE outer sheath</td>
                  <td>PE outer sheath, selected where improved moisture resistance and sheath durability are required.</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section product-detail-section">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Cable construction</span>
            <h2>Layer logic for armoured fixed installation cables</h2>
          </div>
          <div className="product-section-grid">
            <div className="product-section-main">
            <ul className="detail-list">
              {constructionItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="review-note">
              YJV22 and YJV23 share the same core structure. The main difference is the outer sheath material: YJV22 uses PVC, while YJV23 uses PE.
            </div>
          </div>
          <aside className="product-section-visuals xlpe-image-stack product-compact-stack">
            <Image src={yjv22Images.structure} alt="YJV22 and YJV23 structure comparison infographic" width={1200} height={900} sizes="(max-width: 980px) 100vw, 46vw" />
            <Image src={yjv22Images.angled} alt="Angled close-up of YJV23 low-voltage XLPE armoured power cable" width={1200} height={900} sizes="(max-width: 980px) 100vw, 46vw" />
          </aside>
          </div>
        </div>
      </section>

      <section className="section section-muted product-detail-section" id="specifications">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Specifications</span>
            <h2>Key technical parameters</h2>
          </div>
          <div className="product-section-grid">
            <div className="product-section-main">
            <SpecTable rows={yjv22Specs} />
          </div>
          <aside className="product-section-visuals">
          <figure className="xlpe-feature-image product-compact-feature">
            <Image src={yjv22Images.marking} alt="Sheath marking detail for YJV22 low-voltage XLPE armoured cable" width={1200} height={900} sizes="(max-width: 980px) 100vw, 34vw" />
          </figure>
          </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Applications</span>
              <h2>Typical project use cases</h2>
            </div>
          </div>
          <ApplicationCards applications={yjv22Applications} />
        </div>
      </section>

      <InquirySection />
    </>
  );
}

export function LowVoltageXlpeFamilyProductPage() {
  const models = [
    ["YJV", "Cu/XLPE/PVC · Copper conductor, XLPE insulation, PVC sheath", "3 × 70 mm² + 1 × 35 mm²"],
    ["YJY", "Cu/XLPE/PE · Copper conductor, XLPE insulation, PE sheath", "4 × 50 mm²"],
    ["YJLV", "Al/XLPE/PVC · Aluminium conductor, XLPE insulation, PVC sheath", "4 × 95 mm²"],
  ];

  return (
    <>
      <ProductHero
        eyebrow="Conductor, core sizes and sheath"
        title="Low Voltage XLPE Power Cables – 0.6/1 kV"
        description="Huanyu Cable manufactures 0.6/1 kV low voltage XLPE power cables in China, with copper or aluminium conductors and PVC or PE sheath options for distributors, EPC contractors and project buyers. Construction, testing and documentation are reviewed against IEC 60502-1, applicable GB/T requirements or the confirmed project specification before quotation."
        schedule={{
          question: "Does your schedule specify Cu/XLPE/PVC or Al/XLPE/PVC? Check the conductor material, rated voltage, core sizes and outer sheath before requesting a quote.",
          example: <><span>0.6/1 kV</span> · <span>4 × 95 mm²</span> · <span>Cu/XLPE/PVC</span></>,
        }}
        image={familyImages.hero}
        imageAlt="YJV, YJY, YJLV and YJLV22 low-voltage XLPE power cable family"
        primaryHref="#inquiry"
        primaryLabel="Send your LV cable list"
        secondaryHref="#model-family"
        secondaryLabel="View Chinese model references"
        productSlug="low-voltage-xlpe-power-cables"
      />

      <section className={`section ${guide.selection}`} id="lv-schedule">
        <div className="container">
          <span className="eyebrow">Conductor and insulation</span>
          <h2>How to read your LV cable schedule</h2>
          <dl className={guide.materials}>
            <div><dt>Cu/XLPE/PVC</dt><dd>Copper conductor, XLPE insulation and PVC outer sheath.</dd></div>
            <div><dt>Al/XLPE/PVC</dt><dd>Aluminium conductor, XLPE insulation and PVC outer sheath.</dd></div>
          </dl>
          <div className={guide.catalogue}>
            <p><strong>CXV (Vietnam) and N2XY (Europe)</strong> — Both catalogue examples use copper conductors, XLPE insulation and a PVC outer sheath. Confirm the rated voltage and check whether the project requires armour.</p>
            <p><strong>CXV/DSTA</strong> — In this Vietnamese example, DSTA indicates <Link href="/products/low-voltage-armoured-power-cables#sta">steel tape armour</Link>. If your schedule specifies SWA, check the <Link href="/products/low-voltage-armoured-power-cables#swa">steel wire armour</Link> requirements.</p>
            <small>Catalogue examples from CADIVI (CXV, CXV/DSTA) and HELUKABEL (N2XY).</small>
          </div>
          <div className={guide.cores}>
            <h3>Are all the cores the same size?</h3>
            <dl>
              <div><dt>4 × 95 mm²</dt><dd>Four cores, each with a cross-sectional area of 95 mm².</dd></div>
              <div><dt>3 × 95 <strong>+ 1 × 50</strong> mm²</dt><dd>The 50 mm² fourth core shown here is an example. Check the specified size before ordering.</dd></div>
            </dl>
            <p><strong>3.5C × 95 mm² on your BOQ?</strong> This usually means three full-size cores and a smaller fourth core. Please confirm the fourth core’s size and function. <Link className={guide.inlineLink} href="/resources/3-5-core-vs-4-core-cable">Check the fourth core in a 3.5-core cable</Link>.</p>
            <p>Keep any N, PE or PEN marking as printed. PE on a core identifies a protective conductor. In a sheath description, PE means polyethylene.</p>
          </div>
          <div className={guide.routes}>
            <a href="#inquiry">Send your LV cable list</a>
            <Link href="/resources/sta-vs-swa-armoured-cable-guide">Compare steel tape and steel wire armour</Link>
          </div>
        </div>
      </section>

      <section className={`section section-muted ${guide.target}`} id="model-family">
        <div className="container">
          <span className="eyebrow">Chinese model references</span>
          <h2>Which construction does the model describe?</h2>
          <div className="product-section-grid product-section-grid-wide">
            <div className="product-section-main">
              <p>Confirm that the cable is unarmoured before comparing YJV, YJY and YJLV. An underground route or a missing armour code leaves that question open.</p>
              <dl className={guide.models}>
                {models.map(([model, build, size]) => (
                  <div key={model}><dt>{model}</dt><dd>{build}</dd><dd>{size}</dd></div>
                ))}
              </dl>
              <p>The photo shows the three unarmoured cable types. The <span className={guide.unit}>0.6/1 kV</span> sizes in the table are separate examples. Other sizes can be reviewed on request.</p>
              <p><strong>YJLV22</strong> uses an aluminium conductor, XLPE insulation, steel tape armour and a PVC outer sheath. If your schedule lists only <span className={guide.unit}>0.6/1 kV</span> and <span className={guide.unit}>3 × 120 mm²</span> <span className={guide.unit}>+ 1 × 70 mm²</span>, confirm the conductor material and whether armour is required. If steel tape is specified, <Link className={guide.inlineLink} href="/products/low-voltage-armoured-power-cables#sta">check the steel tape construction</Link>.</p>
              <p>Fillers and inner coverings depend on the core arrangement and armour design.</p>
            </div>
            <aside className={`product-section-visuals xlpe-image-stack ${guide.modelPhoto}`}>
              <Image src={familyImages.unarmoured} alt="YJV, YJY and YJLV unarmoured XLPE cable comparison" width={1254} height={1254} sizes="(max-width: 560px) 95vw, 520px" />
            </aside>
          </div>
          <p className={guide.familyNote}>These low-voltage XLPE cables are used for fixed installation and power distribution. The examples above show three unarmoured designs (YJV, YJY and YJLV) and one steel tape armoured design (YJLV22). Confirm the conductor, sheath and armour requirements against your project specification.</p>
        </div>
      </section>

      <section className={`section product-detail-section ${guide.target}`} id="specifications">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Key technical parameters</span>
            <h2>Common supply parameters for the family</h2>
          </div>
          <div className="product-section-grid">
            <div className="product-section-main">
              <SpecTable rows={familySpecs} />
              <h3>RFQ Essentials</h3>
              <ul className="detail-list">
                <li>Voltage rating: 0.6/1 kV or 1.8/3 kV. For 1.8/3 kV, please include the full construction and project specification for review.</li>
                <li>Copper or aluminium conductor</li>
                <li>Number of cores and cross-section</li>
                <li>Unarmoured or project-specified armour requirement</li>
                <li>PVC or PE outer sheath</li>
                <li>Required cable length and packing</li>
                <li>Applicable standard, required tests and delivery documents</li>
              </ul>
              <div className="review-note">
                Testing and document requirements can be reviewed according to the confirmed project specification. <Link className="related-guide-link" href="/resources/low-voltage-xlpe-cable-rfq-checklist#lv-rfq-template">Use the low-voltage RFQ template</Link>.
              </div>
            </div>
            <aside className="product-section-visuals">
              <figure className="xlpe-feature-image product-compact-feature">
                <Image src={familyImages.yjlv22} alt="YJLV22 armoured aluminium low-voltage XLPE power cable" width={1254} height={1254} sizes="(max-width: 980px) 100vw, 34vw" />
              </figure>
            </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container xlpe-positioning">
          <h2>XLPE vs PVC: Insulation, Sheath and Cable Selection</h2>

          <h3>What is the difference between XLPE and PVC cable insulation?</h3>
          <p>
            XLPE (cross-linked polyethylene) is a thermoset insulation material, while conventional PVC (polyvinyl chloride) insulation is thermoplastic. XLPE generally offers higher thermal endurance, but the appropriate insulation depends on the full cable construction, voltage rating, applicable standard and installation conditions. For low-voltage power cables within its scope, IEC 60502-1 specifies construction, dimensions and testing requirements; citing the standard does not, by itself, establish product certification.
          </p>

          <h3>Does a PVC outer sheath mean the cable is PVC-insulated?</h3>
          <p>
            No. Electrical insulation surrounds each conductor, while the outer sheath encloses and protects the cable assembly. For example, YJV uses XLPE insulation with a PVC outer sheath, whereas YJY uses XLPE insulation with a PE outer sheath. A PVC outer sheath does not make an XLPE-insulated cable a PVC-insulated cable.
          </p>
          <p>If a line under XLPE cables reads Cu/PVC/PVC, please confirm whether the insulation should be PVC or XLPE.</p>

          <h3>Can I request a quotation without a complete cable specification?</h3>
          <p>
            Yes. You can share the information currently available, even when your project specification is incomplete. For example, &quot;5 × 10 mm² cable&quot; typically indicates five cores, each with a nominal conductor cross-section of 10 mm², but does not identify the conductor material, voltage rating, insulation, outer sheath or armour requirements.
          </p>
          <p>
            Our team can review your intended application or available project documents and help identify the missing details. If enough information is available, preliminary budget guidance may be possible based on clearly stated assumptions. An accurate specification-based quotation requires confirmation of the cable construction, applicable requirements, quantity and delivery terms.
          </p>
          <p>If available, please share your BOQ, cable schedule or technical specification for review.</p>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Applications</span>
              <h2>Where this product family is commonly used</h2>
            </div>
          </div>
          <ApplicationCards applications={familyApplications} />
        </div>
      </section>

      <InquirySection>
        <p>Have only the operating voltage and conductor size? Send them as written, together with the required length and destination.</p>
        <p><strong>Example enquiry</strong> · 0.6/1 kV, Al/XLPE/PVC, 4 × 95 mm², 600 m.<br />If the armour requirement is unclear, send the original cable list with the installation details.</p>
        <p>Paste the key specification line here. Keep your message under 5,000 characters. For longer schedules or attachments, email the original file.</p>
        <TrackedLink href={`mailto:${site.email}`} eventName="email_click" eventParameters={{ product_slug: "low-voltage-xlpe-power-cables" }}>{site.email}</TrackedLink>
      </InquirySection>
    </>
  );
}
