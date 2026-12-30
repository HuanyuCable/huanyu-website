import Image from "next/image";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";

const overheadImages = {
  hero: "/images/products/overhead-acsr/overhead-insulated-cables-hero.png",
  jkyj: "/images/products/overhead-acsr/jkyj-copper-conductor-closeup.png",
  jklyj: "/images/products/overhead-acsr/jklyj-aluminium-conductor-closeup.png",
  comparison: "/images/products/overhead-acsr/jkyj-jklyj-comparison.png",
};

const acsrImages = {
  hero: "/images/products/overhead-acsr/acsr-lgj-hero.png",
  closeup: "/images/products/overhead-acsr/acsr-conductor-closeup.png",
  structure: "/images/products/overhead-acsr/acsr-steel-core-structure.png",
  crossSection: "/images/products/overhead-acsr/acsr-cross-section.png",
  application: "/images/products/overhead-acsr/acsr-overhead-line-application.png",
};

const overheadModelRows = [
  ["JKYJ", "Copper Conductor XLPE Insulated Overhead Cable", "Copper conductor / black XLPE insulation"],
  ["JKLYJ", "Aluminium Conductor XLPE Insulated Overhead Cable", "Aluminium conductor / black XLPE insulation"],
];

const overheadConstructionRows = [
  ["Conductor", "Copper conductor", "Aluminium conductor"],
  ["Insulation", "XLPE", "XLPE"],
  ["Insulation Colour", "Mainly black", "Mainly black"],
  ["Core Type", "Single core", "Single core"],
  ["Installation", "Overhead distribution line", "Overhead distribution line"],
];

const overheadParameterRows = [
  ["Product Models", "JKYJ, JKLYJ"],
  ["Rated Voltage", "1 kV, 10 kV"],
  ["Conductor", "Copper for JKYJ; aluminium for JKLYJ"],
  ["Insulation", "XLPE"],
  ["Insulation Colour", "Mainly black"],
  ["Core Type", "Single core"],
  ["Typical Application", "Urban and rural overhead distribution lines"],
  ["Standards", "For specification review: GB/T 12527-2008 (≤1 kV) and GB/T 14049-2008 (10 kV), or the buyer's applicable project standard. Production scope, conformity and test documents must be confirmed for the specific order."],
];

const overheadApplications = [
  ["Urban Distribution Lines", "Overhead insulated line construction for urban and suburban distribution projects."],
  ["Rural Power Networks", "Power distribution lines in rural and township grid projects."],
  ["Service Connections", "Suitable for overhead service routes and feeder connections."],
  ["Distribution Network Renovation", "Used in power network renovation where insulated overhead construction is preferred."],
];

const acsrConstructionRows = [
  ["Steel Core", "Provides mechanical strength and tensile support"],
  ["Aluminium Strands", "Provide electrical conductivity"],
  ["Structure", "Concentric stranded bare conductor"],
  ["Insulation", "None; this is a bare overhead conductor"],
  ["Typical Use", "Overhead transmission and distribution lines"],
];

const acsrTypeRows = [
  ["LGJ / ACSR", "Aluminium conductor steel reinforced", "Representative bare overhead conductor type"],
  ["JL", "Aluminium stranded conductor", "Related conductor type, subject to project confirmation"],
  ["LGJF", "Steel reinforced aluminium alloy conductor / anti-corrosion or project-specific variant", "Related option, subject to confirmation"],
  ["AAC / AAAC", "All aluminium or all aluminium alloy conductor", "Related bare conductor options can be discussed according to project requirements"],
];

const acsrFeatures = [
  ["Steel Core", "Mechanical strength and tensile support for overhead line design."],
  ["Aluminium Strands", "Reliable electrical conductivity around the reinforced core."],
  ["Overhead Line Use", "Suitable for transmission and distribution line projects."],
  ["Long-span Projects", "Applicable to span and line designs where reinforced construction is required."],
];

const acsrApplications = [
  ["Overhead Transmission Lines", "Bare conductors for power transmission routes and line construction."],
  ["Distribution Lines", "Suitable for medium-distance overhead distribution line projects."],
  ["Long-span Line Sections", "Steel reinforced construction supports mechanical strength requirements."],
  ["Rural and Grid Projects", "Used in grid expansion, renovation and infrastructure projects."],
];

function ProductHero({
  eyebrow,
  title,
  description,
  badges,
  image,
  imageAlt,
  secondaryHref,
  secondaryLabel,
  productSlug,
}: {
  eyebrow: string;
  title: string;
  description: string;
  badges: string[];
  image: string;
  imageAlt: string;
  secondaryHref: string;
  secondaryLabel: string;
  productSlug: string;
}) {
  return (
    <section className="product-detail-hero xlpe-product-hero">
      <div className="container product-detail-grid">
        <div>
          <Link className="back-link" href="/products">Back to all products</Link>
          <span className="eyebrow light">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="xlpe-hero-badges">
            {badges.map((badge) => (
              <span key={badge}>{badge}</span>
            ))}
          </div>
          <div className="hero-actions">
            <Link className="button" href="#inquiry" data-ga-event="rfq_click" data-ga-cta-location="product_hero" data-ga-product-slug={productSlug}>Request Quote</Link>
            <Link className="button button-ghost" href={secondaryHref}>{secondaryLabel}</Link>
          </div>
        </div>
        <div>
          <div className="product-detail-image xlpe-hero-image overhead-product-image">
            <Image src={image} alt={imageAlt} width={1200} height={900} sizes="(max-width: 980px) 100vw, 45vw" priority />
          </div>
          <p className="product-image-note">Representative product image for structure and quotation discussion. Final construction is confirmed against the applicable specification before quotation.</p>
        </div>
      </div>
    </section>
  );
}

function SpecTable({ rows }: { rows: string[][] }) {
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

function ApplicationCards({ applications, compact = false }: { applications: string[][]; compact?: boolean }) {
  return (
    <div className={`application-grid xlpe-four-card-grid${compact ? " overhead-compact-application-grid" : ""}`}>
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

export function OverheadInsulatedCablesProductPage() {
  return (
    <>
      <ProductHero
        eyebrow="Overhead Insulated Cables"
        title="Overhead Insulated Cables"
        description="JKYJ (copper) and JKLYJ (aluminium) are Chinese model references for XLPE-insulated overhead cable constructions. This page shows representative single-core options for overhead distribution lines. Huanyu Cable reviews project specifications and confirms the suitable manufacturing and supply arrangement before quotation. Overseas enquiries may describe related requirements as overhead insulated cable or aerial insulated cable, with final construction confirmed against the project specification."
        badges={["JKYJ / JKLYJ", "1 kV / 10 kV", "XLPE Insulation", "Black Insulation"]}
        image={overheadImages.hero}
        imageAlt="JKYJ and JKLYJ overhead insulated cable product family"
        secondaryHref="#representative-models"
        secondaryLabel="View Models"
        productSlug="overhead-insulated-cables"
      />

      <section className="section">
        <div className="container xlpe-overview-grid">
          <article className="xlpe-info-card">
            <span className="eyebrow">Product overview</span>
            <h2>JKYJ and JKLYJ for insulated overhead distribution</h2>
            <p>
              JKYJ (copper) and JKLYJ (aluminium) are Chinese model references for XLPE-insulated overhead cable constructions. The JKYJ and JKLYJ examples on this page are single-core insulated cables. List any aerial bundled cable (ABC) or bare conductor, such as ACSR, on a separate BOQ line. Huanyu Cable reviews project specifications and confirms the suitable manufacturing and supply arrangement before quotation.
            </p>
          </article>
          <article className="xlpe-info-card">
            <span className="eyebrow">Supply focus</span>
            <h2>Copper and aluminium conductor options</h2>
            <p>
              JKYJ uses a copper conductor, while JKLYJ uses an aluminium conductor. This page references 1 kV and 10 kV overhead cable requirements; final voltage designation and supply feasibility are verified for each project.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-muted" id="representative-models">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Representative models</span>
              <h2>JKYJ and JKLYJ representative overhead insulated products</h2>
            </div>
          </div>
          <div className="evidence-grid">
            {[
              [overheadImages.jkyj, "JKYJ copper conductor XLPE insulated overhead cable close-up", overheadModelRows[0]],
              [overheadImages.jklyj, "JKLYJ aluminium conductor XLPE insulated overhead cable close-up", overheadModelRows[1]],
            ].map(([src, alt, row]) => {
              const [model, name, construction] = row as string[];
              return (
                <article className="evidence-card overhead-model-card" key={model}>
                  <div className="evidence-image xlpe-gallery-image overhead-card-image">
                    <Image src={src as string} alt={alt as string} width={900} height={900} sizes="(max-width: 760px) 100vw, 33vw" />
                  </div>
                  <div className="overhead-model-card-body">
                    <h3>{model}</h3>
                    <p><strong>{name}</strong></p>
                    <p>{construction}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section product-detail-section" id="cable-construction">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Structure & construction</span>
            <h2>Single-core overhead cable construction</h2>
          </div>
          <div className="product-section-grid product-section-grid-wide">
            <div className="product-section-main">
            <div className="xlpe-table-wrap">
              <table className="xlpe-table">
                <thead>
                  <tr>
                    <th>Layer / Item</th>
                    <th>JKYJ</th>
                    <th>JKLYJ</th>
                  </tr>
                </thead>
                <tbody>
                  {overheadConstructionRows.map(([item, jkyj, jklyj]) => (
                    <tr key={item}>
                      <td>{item}</td>
                      <td>{jkyj}</td>
                      <td>{jklyj}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <aside className="product-section-visuals xlpe-image-stack overhead-image-stack product-compact-stack">
            <figure className="overhead-media-frame">
              <Image src={overheadImages.comparison} alt="JKYJ and JKLYJ overhead insulated cable comparison" width={1200} height={900} sizes="(max-width: 980px) 100vw, 46vw" />
              <figcaption>JKYJ and JKLYJ conductor comparison</figcaption>
            </figure>
          </aside>
          </div>
        </div>
      </section>

      <section className="section section-muted product-detail-section">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Key technical parameters</span>
            <h2>Concise parameters for project quotation</h2>
          </div>
          <div className="product-section-grid">
            <div className="product-section-main">
            <SpecTable rows={overheadParameterRows} />
          </div>
          <aside className="product-section-visuals">
          <article className="xlpe-info-card">
            <span className="eyebrow">Related option</span>
            <h2>Aerial bundled cable discussion</h2>
            <p>
              Aerial Bundled Cable (ABC) is a separate bundled construction, not an automatic substitute for the representative single-core JKYJ/JKLYJ options shown above. ABC enquiries can be reviewed through manufacturing partners once the cable schedule, conductor/core arrangement, supporting or neutral details (if applicable), and required standard are confirmed.
            </p>
          </article>
          </aside>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Typical applications</span>
              <h2>Overhead insulated line project scenarios</h2>
            </div>
          </div>
          <ApplicationCards applications={overheadApplications} />
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Quotation preparation</span>
              <h2>Project RFQ Checklist</h2>
            </div>
            <p>Before quotation, provide the line and cable requirements needed to review the requested construction.</p>
          </div>
          <ul className="detail-list">
            <li>System voltage / cable voltage designation</li>
            <li>Requested construction and cable schedule. For ABC, include phase sizes and any neutral or messenger details. For bare conductors, keep the original conductor code.</li>
            <li>Conductor material</li>
            <li>Nominal cross-section</li>
            <li>Insulation / covering requirement</li>
            <li>Installation / application condition</li>
            <li>Applicable standard / project specification</li>
            <li>Required testing and document scope</li>
            <li>Quantity, delivery destination and schedule</li>
          </ul>
          <div className="review-note">
            <p>Final construction and quotation are confirmed against the submitted project specification.</p>
            <Link className="button" href="/contact" data-ga-event="rfq_click" data-ga-cta-location="overhead_rfq_checklist" data-ga-product-slug="overhead-insulated-cables">Send Cable Schedule / BOQ</Link>
          </div>
        </div>
      </section>

      <section className="section quote-section" id="inquiry">
        <div className="container quote-grid">
          <div>
            <span className="eyebrow light">Quotation review</span>
            <h2>Send the model, voltage grade and line project requirement for review.</h2>
            <p>Huanyu Cable will confirm construction, standard, conductor material, quantity and document requirements before quotation.</p>
          </div>
          <InquiryForm compact />
        </div>
      </section>
    </>
  );
}

export function AcsrBareOverheadConductorsProductPage() {
  return (
    <>
      <ProductHero
        eyebrow="ACSR Bare Overhead Conductors"
        title="ACSR Bare Overhead Conductors"
        description="LGJ / ACSR steel reinforced aluminium conductors for overhead transmission and distribution lines requiring mechanical strength and reliable electrical conductivity."
        badges={["LGJ / ACSR", "Steel Core", "Aluminium Strands", "Bare Overhead Conductor"]}
        image={acsrImages.hero}
        imageAlt="LGJ ACSR bare overhead conductor product view"
        secondaryHref="#structure"
        secondaryLabel="View Structure"
        productSlug="acsr-bare-overhead-conductors"
      />

      <section className="section">
        <div className="container xlpe-overview-grid">
          <article className="xlpe-info-card">
            <span className="eyebrow">Product overview</span>
            <h2>Steel reinforced aluminium conductor for overhead line projects</h2>
            <p>
              ACSR conductors combine a steel core for mechanical strength and outer aluminium strands for electrical conductivity. They are widely used in overhead transmission and distribution lines where tensile strength, span capability and reliable current-carrying performance are required.
            </p>
          </article>
          <article className="xlpe-info-card">
            <span className="eyebrow">Designation note</span>
            <h2>LGJ / ACSR designation note</h2>
            <p>
              LGJ is commonly used as a Chinese project designation for aluminium conductor steel reinforced bare conductors. This page treats LGJ / ACSR as a bare overhead conductor product family for project review.
            </p>
          </article>
        </div>
      </section>

      <section className="section section-muted product-detail-section" id="structure">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Structure & construction</span>
            <h2>Concentric stranded bare conductor structure</h2>
          </div>
          <div className="product-section-grid product-section-grid-wide">
            <div className="product-section-main">
            <div className="xlpe-table-wrap">
              <table className="xlpe-table">
                <thead>
                  <tr>
                    <th>Layer / Item</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {acsrConstructionRows.map(([item, description]) => (
                    <tr key={item}>
                      <td>{item}</td>
                      <td>{description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="review-note">
              ACSR is not described as an insulated cable on this page. It is presented as a bare overhead conductor.
            </div>
          </div>
          <aside className="product-section-visuals xlpe-image-stack overhead-image-stack product-compact-stack acsr-structure-visuals">
            <figure className="overhead-media-frame">
              <Image src={acsrImages.structure} alt="ACSR steel core and aluminium strand structure" width={1200} height={900} sizes="(max-width: 980px) 100vw, 46vw" />
              <figcaption>Steel core and aluminium strand structure</figcaption>
            </figure>
            <figure className="overhead-media-frame">
              <Image src={acsrImages.crossSection} alt="ACSR bare conductor cross section" width={1200} height={900} sizes="(max-width: 980px) 100vw, 46vw" />
              <figcaption>ACSR bare conductor cross section</figcaption>
            </figure>
          </aside>
          </div>
        </div>
      </section>

      <section className="section" id="representative-types">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Representative product types</span>
              <h2>LGJ / ACSR representative bare conductor type</h2>
            </div>
          </div>
          <div className="xlpe-table-wrap">
            <table className="xlpe-table">
              <thead>
                <tr>
                  <th>Model / Type</th>
                  <th>English description</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {acsrTypeRows.map(([type, name, notes]) => (
                  <tr key={type}>
                    <td>{type}</td>
                    <td>{name}</td>
                    <td>{notes}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Key features</span>
              <h2>Key ACSR Points for Project Review</h2>
            </div>
          </div>
          <div className="xlpe-model-grid">
            {acsrFeatures.map(([title, text]) => (
              <article key={title}>
                <span>LGJ / ACSR</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
          <div className="review-note">
            Typical LGJ / ACSR project specifications may include LGJ-35, LGJ-50, LGJ-70, LGJ-95, LGJ-120 and higher sizes, subject to project design, standard requirements and production confirmation.
          </div>
        </div>
      </section>

      <section className="section product-detail-section">
        <div className="container">
          <div className="product-section-intro">
            <span className="eyebrow">Typical applications</span>
            <h2>Transmission and distribution line use cases</h2>
          </div>
          <div className="product-section-grid">
            <div className="product-section-main">
            <ApplicationCards applications={acsrApplications} compact />
          </div>
          <aside className="product-section-visuals">
          <figure className="xlpe-feature-image overhead-media-frame overhead-feature-image product-compact-feature">
            <Image src={acsrImages.application} alt="ACSR bare overhead conductor transmission line application" width={1200} height={900} sizes="(max-width: 980px) 100vw, 46vw" />
            <figcaption>ACSR overhead transmission line application</figcaption>
          </figure>
          </aside>
          </div>
        </div>
      </section>

      <section className="section section-muted">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="eyebrow">Supporting visuals</span>
              <h2>Product views for bare conductor structure discussions</h2>
            </div>
          </div>
          <div className="evidence-grid">
            {[
              [acsrImages.closeup, "ACSR bare conductor close-up"],
              [acsrImages.crossSection, "ACSR conductor cross-section"],
              [acsrImages.structure, "ACSR steel core structure"],
            ].map(([src, alt]) => (
              <figure className="evidence-card overhead-supporting-visual" key={src}>
                <div className="evidence-image xlpe-gallery-image overhead-card-image">
                  <Image src={src} alt={alt} width={900} height={900} sizes="(max-width: 760px) 100vw, 33vw" />
                </div>
                <figcaption>{alt}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section quote-section" id="inquiry">
        <div className="container quote-grid">
          <div>
            <span className="eyebrow light">Quotation review</span>
            <h2>Send the conductor type, size and line design requirement for review.</h2>
            <p>Huanyu Cable will confirm conductor construction, applicable standard, quantity and document requirements before quotation.</p>
          </div>
          <InquiryForm compact />
        </div>
      </section>
    </>
  );
}
