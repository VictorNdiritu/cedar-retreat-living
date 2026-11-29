import { useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";

import cedarRetreatLogo from "@/assets/cedar-retreat-logo-new.png";
import { cedarContact, cedarNavigation } from "@/lib/cedar-content";

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  function isActive(to: string) {
    if (to === "/") {
      return pathname === "/";
    }
    return pathname === to || pathname.startsWith(`${to}/`);
  }

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand-link" href="/" aria-label="Cedar Retreat Nanyuki home">
            <img className="brand-logo" src={cedarRetreatLogo} alt="Cedar Retreat Nanyuki" />
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {cedarNavigation.map((item) => (
              <a
                key={item.to}
                href={item.to}
                className={isActive(item.to) ? "nav-link-active" : undefined}
                aria-current={isActive(item.to) ? "page" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <a className="nav-phone" href={`tel:${cedarContact.phoneLink}`}>
              <Phone size={17} aria-hidden="true" />
              <span>{cedarContact.phoneNumber}</span>
            </a>
            <a className="nav-visit-btn" href="/contact">
              Plan a visit
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div className="mobile-fullscreen-menu" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div className="mobile-menu-header">
            <a className="brand-link" href="/" onClick={() => setMenuOpen(false)}>
              <img className="brand-logo" src={cedarRetreatLogo} alt="Cedar Retreat Nanyuki" />
            </a>
            <button
              type="button"
              className="mobile-menu-toggle"
              style={{ display: "inline-flex" }}
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-menu-links" aria-label="Mobile navigation">
            {cedarNavigation.map((item) => (
              <a
                key={item.to}
                href={item.to}
                className={isActive(item.to) ? "nav-link-active" : undefined}
                aria-current={isActive(item.to) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="mobile-menu-footer">
            <a className="btn-outline" href={`tel:${cedarContact.phoneLink}`}>
              Call {cedarContact.phoneNumber}
            </a>
            <a className="btn-primary" href="/contact" onClick={() => setMenuOpen(false)}>
              Plan a visit
            </a>
          </div>
        </div>
      )}

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <a className="footer-brand" href="/" aria-label="Back to Cedar Retreat home">
              <img src={cedarRetreatLogo} alt="Cedar Retreat Nanyuki" loading="lazy" />
            </a>
            <p className="footer-about-blurb">
              Cedar Retreat Nanyuki is a private luxury retirement community beneath Mount Kenya,
              thoughtfully designed for active adults seeking comfort, independence, wellness, and
              meaningful connections.
            </p>
          </div>

          <div className="footer-col">
            <h4>Address &amp; Contact</h4>
            <ul>
              <li>Nanyuki, Laikipia County, Kenya</li>
              <li>
                <a
                  href="https://maps.google.com/?q=Nanyuki,Kenya"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Nanyuki on Google Maps
                </a>
              </li>
              <li>
                <a href={`tel:${cedarContact.phoneLink}`}>{cedarContact.phoneNumber}</a>
              </li>
              <li>
                <a href={`mailto:${cedarContact.email}`}>{cedarContact.email}</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul>
              {cedarNavigation.map((item) => (
                <li key={item.to}>
                  <a href={item.to}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Information</h4>
            <ul>
              <li>
                <a href="/resources#faqs">FAQs</a>
              </li>
              <li>
                <a href="/resources#guide">Visit &amp; Relocation Guide</a>
              </li>
              <li>
                <a href="/resources#privacy">Privacy &amp; Standards</a>
              </li>
              <li>
                <a href="/contact">Plan a visit</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} Cedar Retreat Nanyuki – Retirement Living. Retire Well.
            Live Fully. Beneath Mount Kenya.
          </span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
