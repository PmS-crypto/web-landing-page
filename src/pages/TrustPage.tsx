export function TrustPage() {
  return (
    <div className="page">
      <section className="section">
        <h1>Institutional-grade trust for everyday investors.</h1>
        <p className="hero-body">
          Borrowing from the rigor of Win Wealth and global brokers, Trackk
          foregrounds regulation, controls, and disclosure in every surface.
        </p>
      </section>

      <section className="section two-col">
        <div>
          <h2>Regulatory</h2>
          <ul className="list">
            <li>SEBI-registered Research Analyst: RAXXXX.</li>
            <li>Registered broker with NSE and BSE.</li>
            <li>Disclosures and conflict-of-interest on every report.</li>
          </ul>
        </div>
        <div>
          <div className="logo-row">
            <div className="logo-pill">SEBI</div>
            <div className="logo-pill">NSE</div>
            <div className="logo-pill">BSE</div>
          </div>
          <p className="small meta">
            Logos here are placeholders. Actual page will link to official
            registration details.
          </p>
        </div>
      </section>

      <section className="section">
        <h2>Security</h2>
        <div className="grid-3">
          <div className="card">
            <h3>Data encryption</h3>
            <p className="small">
              Data encrypted at rest and in transit using industry-standard
              protocols.
            </p>
          </div>
          <div className="card">
            <h3>Secure login</h3>
            <p className="small">
              Device binding and OTP-based flows tuned for Indian users.
            </p>
          </div>
          <div className="card">
            <h3>Infrastructure</h3>
            <p className="small">
              Hosted on audited cloud infra with strict access controls.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Compliance & transparency</h2>
        <ul className="list">
          <li>Clear separation between research and execution.</li>
          <li>No clickbait promises of guaranteed returns.</li>
          <li>Simple language about risks and volatility.</li>
        </ul>
      </section>

      <section className="section">
        <h2>FAQs</h2>
        <div className="accordion">
          {[
            {
              q: "How do you handle my data?",
              a:
                "We only collect what is needed to offer the service and comply with regulation, and we never sell your data."
            },
            {
              q: "How is research created?",
              a:
                "Our team follows documented frameworks and every report includes methodology and disclosures."
            },
            {
              q: "Is my broker account safe?",
              a:
                "Trading is routed via regulated partners with their own security controls and audits."
            },
            {
              q: "Can I delete my data?",
              a:
                "Yes, you can request deletion of your data within the app, subject to regulatory retention rules."
            }
          ].map((item) => (
            <details className="faq-details" key={item.q}>
              <summary>{item.q}</summary>
              <p className="small">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}


