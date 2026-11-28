import { useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, CalendarDays, Mail, Menu, Phone, X } from "lucide-react";

import cedarRetreatLogo from "@/assets/cedar-retreat-logo-new.png";
import { Button } from "@/components/ui/button";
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

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand-link" href="/" aria-label="Cedar Retreat Nanyuki home">
            <img
              className="brand-logo"
              src={cedarRetreatLogo}
              alt="Cedar Retreat Nanyuki"
            />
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

          <Button asChild variant="default" className="nav-visit">
            <a href="/contact">
              <CalendarDays aria-hidden="true" />
              Plan a visit
            </a>
          </Button>

          <details
            className="mobile-menu"
            open={menuOpen}
            onToggle={(event) => setMenuOpen(event.currentTarget.open)}
          >
            <summary aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </summary>
            <nav className="mobile-nav" aria-label="Mobile navigation">
              {cedarNavigation.map((item) => (
                <a
                  key={item.to}
                  href={item.to}
                  className={isActive(item.to) ? "nav-link-active" : undefined}
                  aria-current={isActive(item.to) ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ))}
              <a className="mobile-nav-cta" href="/contact" onClick={closeMenu}>
                Plan a visit <ArrowRight aria-hidden="true" />
              </a>
            </nav>
          </details>
        </div>
      </header>

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand-col">
            <a className="footer-brand" href="/" aria-label="Back to Cedar Retreat home">
              <img src={cedarRetreatLogo} alt="Cedar Retreat Nanyuki" loading="lazy" />
            </a>
            <p className="footer-tagline">Retire Well. Live Fully. Beneath Mount Kenya.</p>
            <span className="footer-sub">
              A private luxury retirement community in Nanyuki, Kenya—where independence, wellness,
              hospitality, and family connection come together.
            </span>
          </div>

          <div className="footer-links-col">
            <h4>Explore</h4>
            <ul>
              {cedarNavigation.map((item) => (
                <li key={item.to}>
                  <a href={item.to}>{item.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links-col">
            <h4>Contact &amp; Resources</h4>
            <ul>
              <li>
                <a href="/resources">Wellness &amp; Family Guide</a>
              </li>
              <li>
                <a href="/living">Cottages &amp; Guest Suites</a>
              </li>
              <li>
                <a href="/media">Photos &amp; Video Tours</a>
              </li>
              <li>
                <a href={`mailto:${cedarContact.email}`}>
                  <Mail aria-hidden="true" /> {cedarContact.email}
                </a>
              </li>
              <li>
                <a href={`tel:${cedarContact.phoneLink}`}>
                  <Phone aria-hidden="true" /> {cedarContact.phoneNumber}
                </a>
              </li>
              <li>
                <a href="/contact" className="footer-cta-link">
                  Arrange a visit <ArrowRight aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} Cedar Retreat Nanyuki – Retirement Living. All rights
            reserved.
          </span>
          <a href="#top">
            Back to top <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
