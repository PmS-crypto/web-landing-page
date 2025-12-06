export function LearnPage() {
  const resources = [
    {
      title: "How to read stock reports",
      tag: "Beginner",
      time: "5 min read"
    },
    {
      title: "IPO verdict methodology",
      tag: "Practical",
      time: "6 min read"
    },
    {
      title: "What is a risk persona",
      tag: "Beginner",
      time: "4 min read"
    },
    {
      title: "Trading basics",
      tag: "Trader",
      time: "7 min read"
    },
    {
      title: "Portfolio diversification",
      tag: "Practical",
      time: "5 min read"
    }
  ];

  return (
    <div className="page">
      <section className="section">
        <h1>Concise playbooks for modern market habits.</h1>
        <p className="hero-body">
          Five-minute reads that translate analyst language into everyday cues
          for Gen Z and young wealth builders.
        </p>
      </section>

      <section className="section">
        <div className="chip-row">
          <button className="chip chip-filled">All</button>
          <button className="chip chip-outline">Beginner</button>
          <button className="chip chip-outline">Practical</button>
          <button className="chip chip-outline">Trader</button>
        </div>
      </section>

      <section className="section">
        <div className="grid-3">
          {resources.map((res) => (
            <div className="card" key={res.title}>
              <div className="tag-pill small">{res.tag}</div>
              <h3>{res.title}</h3>
              <p className="small meta">{res.time}</p>
              <p className="small">
                A low-jargon, visual guide tailored to new Indian investors.
              </p>
              <span className="link-inline small">Read →</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section final-cta minimal">
        <h2>Ready to put this into action?</h2>
        <p>Download Trackk and start applying what you learn.</p>
        <button className="btn btn-primary">Download Trackk</button>
      </section>
    </div>
  );
}


