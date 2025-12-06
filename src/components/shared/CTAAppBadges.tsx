export function CTAAppBadges() {
  return (
    <div className="app-badges">
      <div className="badge-placeholder" style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", transition: "all 0.2s ease" }}>
        <span style={{ fontSize: "20px" }}>🍎</span>
        <div>
          <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>Download on the</div>
          <div style={{ fontSize: "14px", fontWeight: 600 }}>App Store</div>
        </div>
      </div>
      <div className="badge-placeholder" style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer", transition: "all 0.2s ease" }}>
        <span style={{ fontSize: "20px" }}>▶</span>
        <div>
          <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>GET IT ON</div>
          <div style={{ fontSize: "14px", fontWeight: 600 }}>Google Play</div>
        </div>
      </div>
    </div>
  );
}


