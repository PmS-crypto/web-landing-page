import { ReactNode, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { CTAAppBadges } from "./shared/CTAAppBadges";

const navItems = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/features" },
  { label: "Company", to: "/how-it-works" },
  { label: "Resources", to: "/learn" }
];

export function Layout({ children }: { children: ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="app-root">
      <header className="header">
        <div className="container header-inner">
          <div className="header-left">
            <Link to="/" className="logo">
              TRACKK
            </Link>
          </div>
          <nav className="header-nav desktop-only">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  "nav-link" + (isActive ? " nav-link-active" : "")
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <button className="btn btn-primary desktop-only">
              Download Trackk
            </button>
            <button
              className="hamburger mobile-only"
              aria-label="Toggle navigation"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
        {mobileOpen && (
          <div className="mobile-nav mobile-only">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {item.label}
              </NavLink>
            ))}
            <button className="btn btn-primary full-width">
              Download Trackk
            </button>
            <button className="btn btn-secondary-outline full-width">
              See how it works
            </button>
            <div className="mobile-badges">
              <CTAAppBadges />
            </div>
          </div>
        )}
      </header>
      <main className="main">
        <div className="container">{children}</div>
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-col">
            <div className="logo" style={{ marginBottom: "16px" }}>TRACKK</div>
            <CTAAppBadges />
          </div>
          <div className="footer-col">
            <h4>Products</h4>
            <Link to="/features" className="footer-link">
              Features
            </Link>
            <Link to="/screeners" className="footer-link">
              Screeners
            </Link>
            <Link to="/ipos" className="footer-link">
              IPOs
            </Link>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <Link to="/how-it-works" className="footer-link">
              How it works
            </Link>
            <Link to="/trust-security" className="footer-link">
              Trust & Security
            </Link>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <Link to="/learn" className="footer-link">
              Learn
            </Link>
            <a href="mailto:hello@trackk.com" className="footer-link">
              Help
            </a>
            <div className="footer-social" style={{ marginTop: "24px" }}>
              <a href="#" className="social-icon" aria-label="LinkedIn">in</a>
              <a href="#" className="social-icon" aria-label="Instagram">ig</a>
              <a href="#" className="social-icon" aria-label="Facebook">fb</a>
              <a href="#" className="social-icon" aria-label="Twitter">tw</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="container footer-bottom-inner">
            <div>
              <p style={{ marginBottom: "8px", fontSize: "14px", color: "var(--text-secondary)" }}>
                Send your feedback: <a href="mailto:hello@trackk.com" style={{ color: "var(--accent-blue)" }}>hello@trackk.com</a>
              </p>
              <div style={{ display: "flex", gap: "24px", flexWrap: "wrap", marginTop: "16px" }}>
                <a href="#" className="footer-link" style={{ fontSize: "12px", display: "inline" }}>Privacy Policy</a>
                <a href="#" className="footer-link" style={{ fontSize: "12px", display: "inline" }}>Terms & Condition</a>
                <a href="#" className="footer-link" style={{ fontSize: "12px", display: "inline" }}>Copyright Policy</a>
                <a href="#" className="footer-link" style={{ fontSize: "12px", display: "inline" }}>Data Policy</a>
              </div>
            </div>
            <div className="footer-meta">
              © {new Date().getFullYear()} Design Monks. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
      <div className="mobile-sticky-cta mobile-only">
        <div>
          <div className="sticky-title">Get Trackk</div>
          <div className="sticky-sub">Free to download • SEBI-registered</div>
        </div>
        <button className="btn btn-primary small">Download</button>
      </div>
    </div>
  );
}


