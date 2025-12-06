export function FeaturesPage() {
  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <h1>Tools Designed To Empower You</h1>
          <p className="hero-body" style={{ maxWidth: "700px" }}>
            Every insight is built to help you make better, faster decisions. Get
            detailed reports and recommendations for smarter trading and investing.
          </p>
        </div>
      </section>

      <FeatureBlock
        title="Data backed insights"
        align="left"
        description="Every insight is built to help you make better, faster decisions."
        cta="Explore insights →"
      />

      <FeatureBlock
        title="Custom Reports"
        align="right"
        description="Get detailed report and our recommendation of the stock you'd like to trade or invest in."
        cta="View sample report →"
      />

      <FeatureBlock
        title="Portfolio breakdown"
        align="left"
        description="A detailed portfolio is here for you to invest smart to and get on better calls."
        cta="See portfolio flow →"
      />

      <FeatureBlock
        title="Smart Screeners"
        align="right"
        description="Type queries in plain language. Combine fundamentals, price, and sectors."
        cta="Try queries →"
      />

      <FeatureBlock
        title="IPO Reports"
        align="left"
        description="Apply / Neutral / Avoid verdicts with GMP, demand, and financials in one view."
        cta="View IPO dashboard →"
      />
    </div>
  );
}

function FeatureBlock(props: {
  title: string;
  description: string;
  cta: string;
  align: "left" | "right";
}) {
  const isReverse = props.align === "right";
  
  return (
    <section className="section feature-block">
      <div className="container">
        <div className={`feature-block-grid ${isReverse ? "reverse" : ""}`}>
          <div>
            <h2 style={{ marginBottom: "24px" }}>{props.title}</h2>
            <p style={{ fontSize: "18px", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "32px" }}>
              {props.description}
            </p>
            <a href="#" className="link-inline" style={{ color: "var(--accent-blue)", fontSize: "16px", fontWeight: 600 }}>
              {props.cta}
            </a>
          </div>
          <div className="feature-visual">
            <div className="chart-mock">
              <div className="chart-bar positive" style={{ width: "85%" }}>
                1,234.35
              </div>
              <div className="chart-bar positive" style={{ width: "70%" }}>
                987.12
              </div>
              <div className="chart-bar negative" style={{ width: "45%" }}>
                456.78
              </div>
              <div className="chart-bar positive" style={{ width: "90%" }}>
                2,345.67
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
