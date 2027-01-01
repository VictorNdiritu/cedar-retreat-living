import { useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useTranslation } from "react-i18next";

import cedarRetreatLogo from "@/assets/cedar-retreat-logo-new.png";
import { LanguageSelector } from "@/components/LanguageSelector";
import {
  buildLocalizedPath,
  DEFAULT_LANG,
  detectBrowserLanguage,
  getLangFromPath,
  getStoredLanguage,
  savePreferredLanguage,
  stripLangPrefix,
  type SupportedLang,
} from "@/i18n";
import { cedarContact, cedarNavigation } from "@/lib/cedar-content";

const COOKIE_DISMISSED_KEY = "cedar_cookie_notice_dismissed";

export function SiteLayout({
  children,
  lang,
}: {
  children: ReactNode;
  lang?: SupportedLang;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cookieDismissed, setCookieDismissed] = useState(true);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { i18n, t } = useTranslation();

  const urlLang = lang ?? getLangFromPath(pathname);
  const basePath = stripLangPrefix(pathname);

  // Keep i18next synchronized with explicit URL language on SSR & client
  if (i18n.language !== urlLang && urlLang !== DEFAULT_LANG) {
    void i18n.changeLanguage(urlLang);
  }

  useEffect(() => {
    const isBot =
      typeof navigator !== "undefined" &&
      /bot|crawl|spider|slurp|googlebot|bingbot/i.test(navigator.userAgent);

    let targetLang: SupportedLang = urlLang;

    if (urlLang !== DEFAULT_LANG) {
      // Explicit language URL (/fr/, /de/, /es/) always takes precedence
      targetLang = urlLang;
    } else if (!isBot) {
      const stored = getStoredLanguage();
      if (stored) {
        targetLang = stored;
      } else {
        targetLang = detectBrowserLanguage();
        if (targetLang !== DEFAULT_LANG) {
          savePreferredLanguage(targetLang);
        }
      }
    }

    if (i18n.language !== targetLang) {
      void i18n.changeLanguage(targetLang);
    }
    document.documentElement.lang = targetLang;
  }, [urlLang, i18n]);

  useEffect(() => {
    try {
      setCookieDismissed(window.localStorage.getItem(COOKIE_DISMISSED_KEY) === "1");
    } catch {
      setCookieDismissed(false);
    }
  }, []);

  function dismissCookieNotice() {
    setCookieDismissed(true);
    try {
      window.localStorage.setItem(COOKIE_DISMISSED_KEY, "1");
    } catch {
      // Ignore storage errors
    }
  }

  const activeLang = (i18n.language as SupportedLang) || urlLang;

  function isActive(to: string) {
    if (to === "/") {
      return basePath === "/";
    }
    return basePath === to || basePath.startsWith(`${to}/`);
  }

  return (
    <div className="site-shell" id="top">
      <header className="site-header">
        <div className="container nav-inner">
          <a
            className="brand-link"
            href={buildLocalizedPath("/", activeLang)}
            aria-label="Anderson Gardens Nanyuki"
          >
            <img className="brand-logo" src={cedarRetreatLogo} alt="Anderson Gardens Nanyuki" />
          </a>

          <nav className="desktop-nav" aria-label="Main navigation">
            {cedarNavigation.map((item) => (
              <a
                key={item.to}
                href={buildLocalizedPath(item.to, activeLang)}
                className={isActive(item.to) ? "nav-link-active" : undefined}
                aria-current={isActive(item.to) ? "page" : undefined}
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </nav>

          <div className="nav-actions">
            <LanguageSelector currentPath={pathname} />
            <a className="nav-phone" href={`tel:${cedarContact.phoneLink}`}>
              <Phone size={17} aria-hidden="true" />
              <span>{cedarContact.phoneNumber}</span>
            </a>
            <a className="nav-visit-btn" href={buildLocalizedPath("/contact", activeLang)}>
              {t("nav.planVisit")}
            </a>
          </div>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label={t("nav.openMenu")}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="mobile-fullscreen-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div className="mobile-menu-header">
            <a
              className="brand-link"
              href={buildLocalizedPath("/", activeLang)}
              onClick={() => setMenuOpen(false)}
            >
              <img className="brand-logo" src={cedarRetreatLogo} alt="Anderson Gardens Nanyuki" />
            </a>
            <button
              type="button"
              className="mobile-menu-toggle"
              style={{ display: "inline-flex" }}
              aria-label={t("nav.closeMenu")}
              onClick={() => setMenuOpen(false)}
            >
              <X size={24} aria-hidden="true" />
            </button>
          </div>

          <nav className="mobile-menu-links" aria-label="Mobile navigation">
            {cedarNavigation.map((item) => (
              <a
                key={item.to}
                href={buildLocalizedPath(item.to, activeLang)}
                className={isActive(item.to) ? "nav-link-active" : undefined}
                aria-current={isActive(item.to) ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {t(`nav.${item.key}`)}
              </a>
            ))}
          </nav>

          <div className="mobile-menu-footer">
            <LanguageSelector
              currentPath={pathname}
              variant="mobile"
              onSelect={() => setMenuOpen(false)}
            />
            <a className="btn-outline" href={`tel:${cedarContact.phoneLink}`}>
              {t("nav.call", { phone: cedarContact.phoneNumber })}
            </a>
            <a
              className="btn-primary"
              href={buildLocalizedPath("/contact", activeLang)}
              onClick={() => setMenuOpen(false)}
            >
              {t("nav.planVisit")}
            </a>
          </div>
        </div>
      )}

      <main>{children}</main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <a
              className="footer-brand"
              href={buildLocalizedPath("/", activeLang)}
              aria-label="Anderson Gardens Nanyuki"
            >
              <img src={cedarRetreatLogo} alt="Anderson Gardens Nanyuki" loading="lazy" />
            </a>
            <p className="footer-about-blurb">{t("footer.aboutBlurb")}</p>
          </div>

          <div className="footer-col">
            <h4>{t("footer.addressHeading")}</h4>
            <ul>
              <li>{t("footer.addressLine")}</li>
              <li>
                <a
                  href={cedarContact.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t("footer.mapLink")}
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
            <h4>{t("footer.quickLinksHeading")}</h4>
            <ul>
              {cedarNavigation.map((item) => (
                <li key={item.to}>
                  <a href={buildLocalizedPath(item.to, activeLang)}>{t(`nav.${item.key}`)}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>{t("footer.infoHeading")}</h4>
            <ul>
              <li>
                <a href={`${buildLocalizedPath("/resources", activeLang)}#faqs`}>
                  {t("footer.faqs")}
                </a>
              </li>
              <li>
                <a href={`${buildLocalizedPath("/resources", activeLang)}#guide`}>
                  {t("footer.guide")}
                </a>
              </li>
              <li>
                <a href={`${buildLocalizedPath("/resources", activeLang)}#privacy`}>
                  {t("footer.privacy")}
                </a>
              </li>
              <li>
                <a href={buildLocalizedPath("/contact", activeLang)}>{t("nav.planVisit")}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>{t("footer.copyright", { year: new Date().getFullYear() })}</span>
          <a href="#top">{t("footer.backToTop")}</a>
        </div>
      </footer>

      {!cookieDismissed && (
        <div className="cookie-banner" role="region" aria-label={t("footer.privacy")}>
          <p>{t("cookieNotice.text")}</p>
          <button type="button" className="btn-outline cookie-btn" onClick={dismissCookieNotice}>
            {t("cookieNotice.dismiss")}
          </button>
        </div>
      )}
    </div>
  );
}
