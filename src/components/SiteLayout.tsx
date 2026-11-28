import { useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { ArrowDown, ArrowRight, CalendarDays, Menu, Phone, X } from "lucide-react";

import cedarRetreatLogo from "@/assets/cedar-retreat-logo.png.asset.json";
import { Button } from "@/components/ui/button";
import { cedarContact, cedarNavigation } from "@/lib/cedar-content";

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="container nav-inner">
          <a className="brand-link" href="/" aria-label="Cedar Retreat Nanyuki home">
            <img className="brand-logo" src={cedarRetreatLogo.url} alt="Cedar Retreat Nanyuki" />
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {cedarNavigation.map((item) => (
              <a
                key={item.to}
                href={item.to}
                className={pathname === item.to ? "nav-link-active" : undefined}
                aria-current={pathname === item.to ? "page" : undefined}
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
                  className={pathname === item.to ? "nav-link-active" : undefined}
                  aria-current={pathname === item.to ? "page" : undefined}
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
              <img src={cedarRetreatLogo.url} alt="Cedar Retreat Nanyuki" loading="lazy" />
            </a>
            <p className="footer-tagline">Compassion.Dignity.Independence</p>
            <span className="footer-sub">
              Retire Well. Live Fully. Beneath Mount Kenya.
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
            <h4>For Families</h4>
            <ul>
              <li>
                <a href="/resources">Family Guide &amp; FAQs</a>
              </li>
              <li>
                <a href="/living">Independent &amp; Supported Living</a>
              </li>
              <li>
                <a href="/media">Photos &amp; Video Tours</a>
              </li>
              <li>
                <a href={`tel:${cedarContact.phoneLink}`}>
                  <Phone aria-hidden="true" /> {cedarContact.phoneNumber}
                </a>
              </li>
              <li>
                <a href={`mailto:${cedarContact.email}`}>{cedarContact.email}</a>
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
          <span>© {new Date().getFullYear()} Cedar Retreat Nanyuki. All rights reserved.</span>
          <a href="#top">
            Back to top <ArrowDown aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
