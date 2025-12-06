export function IpoPage() {
  const ipoItems = [
    {
      name: "Acme Tech Ltd",
      sector: "IT",
      verdict: "Apply",
      gmp: "₹120",
      reason: "Strong growth, healthy margins, and reasonable pricing."
    },
    {
      name: "Urban Retail Co",
      sector: "Retail",
      verdict: "Neutral",
      gmp: "₹30",
      reason: "Decent growth but valuation is on the higher side."
    },
    {
      name: "Legacy Infra",
      sector: "Infrastructure",
      verdict: "Avoid",
      gmp: "₹-5",
      reason: "High debt and inconsistent earnings track record."
    }
  ];

  return (
    <div className="page">
      <section className="section">
        <h1>IPO intelligence with wealth-desk discipline.</h1>
        <p className="hero-body">
          Clear verdicts, GMP context, and narrative notes — all formatted like
          a premium deal memo so you skip the hype cycle.
        </p>
      </section>

      <section className="section">
        <div className="filter-bar">
          <select>
            <option>Verdict: All</option>
            <option>Apply</option>
            <option>Neutral</option>
            <option>Avoid</option>
          </select>
          <select>
            <option>Date: All</option>
            <option>Upcoming</option>
            <option>Live</option>
            <option>Recently listed</option>
          </select>
          <select>
            <option>Sector: All</option>
            <option>IT</option>
            <option>Banking</option>
            <option>Infra</option>
          </select>
          <select>
            <option>Demand: All</option>
            <option>High</option>
            <option>Normal</option>
            <option>Low</option>
          </select>
          <button className="link-inline small">Reset filters</button>
        </div>
      </section>

      <section className="section">
        <div className="ipo-list">
          {ipoItems.map((ipo) => (
            <div className="card ipo-card" key={ipo.name}>
              <div className="ipo-header">
                <div>
                  <h3>{ipo.name}</h3>
                  <p className="small meta">{ipo.sector}</p>
                </div>
                <span className={`chip chip-${ipo.verdict.toLowerCase()}`}>
                  {ipo.verdict}
                </span>
              </div>
              <div className="ipo-meta small">
                <span>GMP: {ipo.gmp}</span>
                <span>Issue: DD–DD Mon</span>
                <span>Lot size: 1 lot</span>
              </div>
              <p className="small">{ipo.reason}</p>
              <span className="link-inline small">View full report →</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}


