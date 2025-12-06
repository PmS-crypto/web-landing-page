export function ScreenersPage() {
  const exampleQueries = [
    "Stocks with ROE > 15%",
    "Breakout stocks under ₹200",
    "Cheap IT stocks",
    "PSU banks with dividends"
  ];

  const themes = [
    "Celebrity portfolios",
    "Turnarounds",
    "Promoter activity",
    "Trending sectors",
    "Midcap growth",
    "Value stocks"
  ];

  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <h1>Just tell us what you want to find.</h1>
          <p className="hero-body" style={{ maxWidth: "700px" }}>
            Type queries in plain language or pick from our themes. We translate it into precise filters instantly.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="feature-block-grid">
            <div>
              <h2 style={{ marginBottom: "24px" }}>Try these queries</h2>
              <div className="chip-row">
                {exampleQueries.map((q) => (
                  <button key={q} className="chip chip-outline" style={{ cursor: "pointer" }}>
                    {q}
                  </button>
                ))}
              </div>
              <div className="input-block">
                <div className="search-input">
                  <span style={{ fontSize: "16px" }}>🔍</span>
                  <input
                    type="text"
                    placeholder="Type: 'Midcap IT stocks with low debt and high ROE'"
                  />
                </div>
                <p className="input-help small" style={{ marginTop: "8px", color: "var(--text-muted)" }}>
                  We'll translate this into filters for you.
                </p>
              </div>
            </div>
            <div>
              <h3 style={{ marginBottom: "16px" }}>Sample results</h3>
              <div className="card table-card">
                <div className="table-header small">
                  <span>Ticker</span>
                  <span>Change %</span>
                  <span>Key metric</span>
                  <span>Tag</span>
                </div>
                {["TCKK", "BANKX", "ITCO", "PSU1"].map((ticker, index) => (
                  <div className="table-row small" key={ticker}>
                    <span>{ticker}</span>
                    <span className={index % 2 === 0 ? "pos" : "neg"}>
                      {index % 2 === 0 ? "+2.3%" : "-0.8%"}
                    </span>
                    <span>{index % 2 === 0 ? "ROE 18%" : "Dividend 4.0%"}</span>
                    <span>{index % 2 === 0 ? "Growth" : "Dividend"}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2 style={{ textAlign: "center", marginBottom: "48px" }}>Or start with ready-made screeners</h2>
          <div className="features-grid">
            {themes.map((theme) => (
              <div key={theme} className="feature-card">
                <h3>{theme}</h3>
                <p style={{ color: "var(--text-secondary)", marginTop: "8px" }}>
                  Curated screener for {theme.toLowerCase()} opportunities.
                </p>
                <a href="#" className="link-inline" style={{ color: "var(--accent-blue)", marginTop: "16px", display: "inline-block" }}>
                  View screener →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
