import { CTAAppBadges } from "../components/shared/CTAAppBadges";

export function HomePage() {
  return (
    <div className="page home-page">
      {/* Hero Section */}
      <section className="section hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-left">
              <span className="hero-badge">BUILT FOR THE NEW GEN</span>
              <h1>
                Invest Smart. <span className="highlight">Trade Better.</span>
              </h1>
              <p className="hero-body">
                Join The Next Gen Of Traders And Investors with The Powerful Tools
                For Smarter Trading And Investing.
              </p>
              <div className="hero-ctas">
                <button className="btn btn-primary">
                  Download Trackk
                  <span style={{ marginLeft: "8px" }}>→</span>
                </button>
              </div>
              <div className="hero-badges">
                <CTAAppBadges />
              </div>
            </div>
            <div className="hero-right">
              <div className="hero-gradient" aria-hidden="true" />
              <div className="phone-mockups">
                <div className="phone-card">
                  <div className="phone-header">Stock Verdict</div>
                  <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
                    <span className="chip chip-buy">BUY</span>
                    <span style={{ fontSize: "13px", color: "var(--text-muted)" }}>Long term</span>
                  </div>
                  <p style={{ fontSize: "14px", color: "var(--text-secondary)", margin: 0 }}>
                    Strong earnings, low debt, consistent ROE.
                  </p>
                </div>
                <div className="phone-card">
                  <div className="phone-header">Screener Results</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                      ABC Ltd — ROE 18% • P/E 14
                    </div>
                    <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                      XYZ Bank — Dividend 4.2%
                    </div>
                    <div style={{ fontSize: "13px", color: "var(--text-secondary)" }}>
                      TechCo — Breakout above 200 DMA
                    </div>
                  </div>
                </div>
                <div className="phone-card">
                  <div className="phone-header">IPO Verdict</div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                    <span style={{ fontSize: "14px", fontWeight: 600 }}>Acme IPO</span>
                    <span className="chip chip-apply">Apply</span>
                  </div>
                  <p style={{ fontSize: "14px", color: "var(--text-secondary)", margin: 0 }}>
                    Healthy growth, strong demand, reasonable valuation.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Partner Logos */}
      <section className="partners-section">
        <div className="container">
          <div className="partners-grid">
            <div className="partner-logo">SEBI</div>
            <div className="partner-logo">NSE</div>
            <div className="partner-logo">BSE</div>
            <div className="partner-logo">Lightspeed</div>
            <div className="partner-logo">GSF</div>
          </div>
        </div>
      </section>

      {/* Tools Section */}
      <section className="section">
        <div className="container">
          <div className="feature-block-grid">
            <div>
              <h2>Tools Designed To Empower You</h2>
              <div style={{ marginTop: "48px", display: "flex", flexDirection: "column", gap: "32px" }}>
                <div>
                  <h3 style={{ marginBottom: "12px" }}>Data backed insights</h3>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                    Every insight is built to help you make better, faster decisions.
                  </p>
                </div>
                <div>
                  <h3 style={{ marginBottom: "12px" }}>Custom Reports</h3>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                    Get detailed report and our recommendation of the stock you'd like to
                    trade or invest in.
                  </p>
                </div>
                <div>
                  <h3 style={{ marginBottom: "12px" }}>Portfolio breakdown</h3>
                  <p style={{ color: "var(--text-secondary)", lineHeight: 1.6 }}>
                    A detailed portfolio is here for you to invest smart to and get on
                    better calls.
                  </p>
                </div>
              </div>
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
                <div className="chart-bar negative" style={{ width: "30%" }}>
                  234.56
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Coming Soon Section */}
      <section className="section">
        <div className="container">
          <div className="coming-soon-section">
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "var(--spacing-2xl)", alignItems: "center" }}>
              <div>
                <span className="coming-soon-badge">COMING SOON</span>
                <h2 style={{ marginBottom: "var(--spacing-md)" }}>Smart tools for the smart you</h2>
                <p style={{ fontSize: "18px", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "var(--spacing-lg)" }}>
                  A custom one of a kind single screen trading experience waiting for you.
                </p>
                <div style={{ display: "flex", gap: "var(--spacing-sm)", flexWrap: "wrap" }}>
                  <button className="btn btn-primary">Join the waitlist →</button>
                  <button className="btn btn-secondary">Get Started →</button>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div className="gauge-mock">
                  <div className="gauge-value">10</div>
                  <div className="gauge-label">Track Score</div>
                  <div style={{ fontSize: "11px", color: "var(--accent-secondary)", marginTop: "var(--spacing-xs)" }}>
                    Every, bullish
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials - Excellent Everywhere */}
      <section className="testimonials-section">
        <div className="container">
          <div className="testimonials-header">
            <h2>Excellent everywhere</h2>
            <p style={{ fontSize: "18px", color: "var(--text-secondary)", marginTop: "var(--spacing-sm)", maxWidth: "600px", margin: "var(--spacing-sm) auto 0" }}>
              See the stories of people worldwide choosing Trackk.
            </p>
            <div style={{ display: "flex", gap: "var(--spacing-xs)", justifyContent: "center", marginTop: "var(--spacing-lg)" }}>
              <button className="btn btn-secondary small">←</button>
              <button className="btn btn-secondary small">→</button>
            </div>
          </div>
          <div className="testimonials-grid" style={{ marginTop: "var(--spacing-xl)" }}>
            <div className="testimonial-card">
              <div className="testimonial-quote">
                It is so quick. It took only 16 seconds to get the stock report.
              </div>
              <div style={{ marginTop: "var(--spacing-md)", padding: "var(--spacing-xl)", background: "var(--bg-surface)", borderRadius: "var(--radius)", textAlign: "center", color: "var(--text-muted)", fontSize: "13px" }}>
                Video
              </div>
              <div style={{ marginTop: "var(--spacing-sm)", fontSize: "14px", color: "var(--text-secondary)" }}>
                - Samadrita T, United States
              </div>
            </div>
            <div className="testimonial-card">
              <div className="testimonial-quote">
                It is so quick. It took only 16 seconds to get the stock report.
              </div>
              <div style={{ marginTop: "var(--spacing-md)", padding: "var(--spacing-xl)", background: "var(--bg-surface)", borderRadius: "var(--radius)", textAlign: "center", color: "var(--text-muted)", fontSize: "13px" }}>
                Video
              </div>
              <div style={{ marginTop: "var(--spacing-sm)", fontSize: "14px", color: "var(--text-secondary)" }}>
                - Samadrita T, United States
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "64px" }}>
            <span className="chip" style={{ marginBottom: "16px", display: "inline-block" }}>
              TESTIMONIAL
            </span>
            <h2>Get To Know Our Clients</h2>
          </div>
          <div className="testimonials-grid">
            <div className="testimonial-card" style={{ background: "rgba(0, 255, 136, 0.05)", borderColor: "rgba(0, 255, 136, 0.2)" }}>
              <div style={{ fontSize: "32px", color: "var(--accent-blue)", marginBottom: "16px" }}>"</div>
              <p style={{ fontSize: "16px", lineHeight: 1.6, color: "var(--text-secondary)", marginBottom: "24px" }}>
                I like getting the SMS & knowing the job done. I also enjoy it because my product,
              </p>
              <div className="stars">★★★★★</div>
              <div className="testimonial-author" style={{ marginTop: "24px" }}>
                <div className="testimonial-avatar" />
                <div className="testimonial-info">
                  <div className="testimonial-name">Mike Torollo</div>
                  <div className="testimonial-role">CEO of InTech</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <div style={{ fontSize: "32px", color: "var(--accent-blue)", marginBottom: "16px" }}>"</div>
              <p style={{ fontSize: "16px", lineHeight: 1.6, color: "var(--text-secondary)", marginBottom: "24px" }}>
                Design Monks offers producers a cost-effective selling tool, giving the ability to post prices that you want on an exchange visible,
              </p>
              <div className="stars">★★★★★</div>
              <div className="testimonial-author" style={{ marginTop: "24px" }}>
                <div className="testimonial-avatar" />
                <div className="testimonial-info">
                  <div className="testimonial-name">Thomas Magnum</div>
                  <div className="testimonial-role">Benellon NSW</div>
                </div>
              </div>
            </div>
            <div className="testimonial-card" style={{ background: "rgba(0, 255, 136, 0.05)", borderColor: "rgba(0, 255, 136, 0.2)" }}>
              <div style={{ fontSize: "32px", color: "var(--accent-blue)", marginBottom: "16px" }}>"</div>
              <p style={{ fontSize: "16px", lineHeight: 1.6, color: "var(--text-secondary)", marginBottom: "24px" }}>
                We have successfully used this product and have been very happy with the results & look forward to using it again this year.,
              </p>
              <div className="stars">★★★★★</div>
              <div className="testimonial-author" style={{ marginTop: "24px" }}>
                <div className="testimonial-avatar" />
                <div className="testimonial-info">
                  <div className="testimonial-name">Sikherds Hawkins</div>
                  <div className="testimonial-role">Marketing Manager of Upwork</div>
                </div>
              </div>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <button className="btn btn-secondary">
              View More <span style={{ marginLeft: "8px" }}>→</span>
            </button>
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="mobile-section">
        <div className="container">
          <h2>Better is possible. Meet the internet again.</h2>
          <p style={{ fontSize: "18px", color: "var(--text-secondary)", marginTop: "16px", maxWidth: "600px", margin: "16px auto 0" }}>
            Experience Trackk on mobile with our powerful app designed for the next generation of traders.
          </p>
          <div className="mobile-phones">
            <div className="phone-frame">
              <div className="phone-screen" />
            </div>
            <div className="qr-code">QR Code</div>
            <div className="phone-frame">
              <div className="phone-screen" />
            </div>
          </div>
          <div style={{ marginTop: "48px" }}>
            <CTAAppBadges />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="section" style={{ textAlign: "center" }}>
        <div className="container">
          <h2>Ready to invest smarter?</h2>
          <p style={{ fontSize: "20px", color: "var(--text-secondary)", marginTop: "24px", marginBottom: "32px" }}>
            Download Trackk and start your investing journey today.
          </p>
          <button className="btn btn-primary" style={{ fontSize: "16px", padding: "16px 32px" }}>
            Download Trackk
          </button>
        </div>
      </section>
    </div>
  );
}
