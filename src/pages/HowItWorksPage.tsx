import { useState } from "react";

const steps = [
  {
    title: "Install & KYC",
    body: "Download Trackk, sign in, and complete standard KYC with our SEBI-regulated broker partner.",
    faqs: [
      { q: "Why do I need KYC?", a: "KYC is required by regulators so we can enable trading and keep your account secure." },
      { q: "Is my PAN safe?", a: "Your PAN and documents are encrypted and handled under strict compliance policies." }
    ]
  },
  {
    title: "Portfolio questions",
    body: "Answer 10 simple questions about your goals, time horizon, and comfort with swings.",
    faqs: [
      { q: "What is a risk persona?", a: "A simple profile of how much risk you can reasonably take based on your situation." }
    ]
  },
  {
    title: "Stock & IPO research",
    body: "Explore stock reports with clear verdicts and reasoning. Check IPO dashboards with key numbers.",
    faqs: [
      { q: "Do you give stock tips?", a: "We provide structured research and verdicts; you stay in control of decisions." }
    ]
  },
  {
    title: "Screeners",
    body: "Use smart and pre-built screeners to discover ideas — from value picks to trending sectors.",
    faqs: []
  },
  {
    title: "Trade execution (Coming soon)",
    body: "Soon, you'll be able to go from research to execution seamlessly within Trackk.",
    faqs: []
  }
];

export function HowItWorksPage() {
  const [openFaqIndex, setOpenFaqIndex] = useState<string | null>(null);

  return (
    <div className="page">
      <section className="section">
        <div className="container">
          <h1>From download to first decision in minutes.</h1>
          <p className="hero-body" style={{ maxWidth: "700px" }}>
            Here's exactly what happens inside Trackk — simple steps to get you started.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
            {steps.map((step, index) => (
              <div key={index} className="timeline-item">
                <div className="timeline-marker">
                  <div className="timeline-circle">{index + 1}</div>
                  {index < steps.length - 1 && <div className="timeline-line" />}
                </div>
                <div className="timeline-content" style={{ flex: 1, paddingBottom: "24px" }}>
                  <h3 style={{ marginBottom: "12px" }}>{step.title}</h3>
                  <p style={{ color: "var(--text-secondary)", marginBottom: "16px" }}>{step.body}</p>
                  {step.faqs.length > 0 && (
                    <div style={{ marginTop: "16px" }}>
                      {step.faqs.map((faq, faqIndex) => (
                        <details
                          key={faqIndex}
                          className="faq-details"
                          open={openFaqIndex === `${index}-${faqIndex}`}
                          onToggle={(e) => {
                            if (e.currentTarget.open) {
                              setOpenFaqIndex(`${index}-${faqIndex}`);
                            } else {
                              setOpenFaqIndex(null);
                            }
                          }}
                        >
                          <summary style={{ cursor: "pointer", fontWeight: 600, marginBottom: "8px" }}>
                            {faq.q}
                          </summary>
                          <p style={{ color: "var(--text-secondary)", fontSize: "14px", marginTop: "8px" }}>
                            {faq.a}
                          </p>
                        </details>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ textAlign: "center" }}>
        <div className="container">
          <h2>Ready to try it?</h2>
          <p style={{ fontSize: "18px", color: "var(--text-secondary)", marginTop: "16px", marginBottom: "32px" }}>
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
