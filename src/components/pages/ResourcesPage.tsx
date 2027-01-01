import { useTranslation } from "react-i18next";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { buildLocalizedPath, DEFAULT_LANG, type SupportedLang } from "@/i18n";
import { cedarContact } from "@/lib/cedar-content";

interface FaqLink {
  label: string;
  href: string;
}

interface FaqItem {
  question: string;
  answer: string;
  links?: FaqLink[];
  cta?: { text: string; label: string };
}

export function ResourcesPage({ lang = DEFAULT_LANG }: { lang?: SupportedLang }) {
  const { i18n, t } = useTranslation();
  const activeLang = (i18n.language as SupportedLang) || lang;
  const faqs = t("resources.faqs", { returnObjects: true }) as FaqItem[];

  return (
    <SiteLayout lang={lang}>
      <section className="page-header-band">
        <div className="container">
          <h1>{t("resources.headerTitle")}</h1>
          <p className="page-header-lead">{t("resources.headerLead")}</p>
        </div>
      </section>

      <section className="section-band" id="guide">
        <div className="container">
          <h2 className="editorial-heading">{t("resources.guideHeading")}</h2>
          <p className="prose-measure" style={{ marginTop: "14px" }}>
            {t("resources.guideIntro")}
          </p>

          <div className="editorial-cols-2">
            <div>
              <ul className="ruled-list">
                <li className="ruled-list-item">
                  <h3>{t("resources.step1Title")}</h3>
                  <p>{t("resources.step1Desc")}</p>
                </li>
                <li className="ruled-list-item">
                  <h3>{t("resources.step2Title")}</h3>
                  <p>{t("resources.step2Desc")}</p>
                </li>
              </ul>
            </div>

            <div>
              <ul className="ruled-list">
                <li className="ruled-list-item">
                  <h3>{t("resources.step3Title")}</h3>
                  <p>{t("resources.step3Desc")}</p>
                </li>
                <li className="ruled-list-item">
                  <h3>{t("resources.step4Title")}</h3>
                  <p>{t("resources.step4Desc")}</p>
                </li>
              </ul>
            </div>
          </div>

          <div className="photo-placeholder-note" style={{ marginTop: "36px" }}>
            <strong>{t("resources.brochureLabel")}</strong> {t("resources.brochureText")}{" "}
            <a
              className="quiet-link"
              style={{ minHeight: "auto" }}
              href={`mailto:${cedarContact.email}`}
            >
              {cedarContact.email}
            </a>{" "}
            {t("resources.brochureOr")}{" "}
            <a
              className="quiet-link"
              style={{ minHeight: "auto" }}
              href={buildLocalizedPath("/contact", activeLang)}
            >
              {t("resources.brochureContactLink")}
            </a>
            .
          </div>
        </div>
      </section>

      <section className="section-band section-band-muted" id="faqs">
        <div className="container faq-layout">
          <div>
            <h2 className="editorial-heading">{t("resources.faqsHeading")}</h2>
            <p className="prose-measure" style={{ marginTop: "16px" }}>
              {t("resources.faqsIntro")}
            </p>
            <p style={{ marginTop: "20px" }}>
              <a className="quiet-link" href={`tel:${cedarContact.phoneLink}`}>
                {t("resources.callLabel", { phone: cedarContact.phoneNumber })}
              </a>
            </p>
            <p style={{ marginTop: "6px" }}>
              <a className="quiet-link" href={`mailto:${cedarContact.email}`}>
                {t("resources.emailLabel", { email: cedarContact.email })}
              </a>
            </p>
          </div>

          <div className="faq-box">
            <Accordion type="single" collapsible defaultValue="item-0">
              {faqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`item-${index}`}>
                  <AccordionTrigger className="faq-trigger">{faq.question}</AccordionTrigger>
                  <AccordionContent className="faq-content">
                    <p style={{ margin: 0, whiteSpace: "pre-line" }}>{faq.answer}</p>
                    {faq.links && faq.links.length > 0 && (
                      <ul style={{ margin: "12px 0 0", paddingLeft: "18px", display: "grid", gap: "6px" }}>
                        {faq.links.map((link) => {
                          const isInternal = link.href.startsWith("/");
                          const href = isInternal
                            ? buildLocalizedPath(link.href, activeLang)
                            : link.href;
                          return (
                            <li key={link.href}>
                              <a
                                className="quiet-link"
                                style={{ minHeight: "auto", fontSize: "16px" }}
                                href={href}
                                target={isInternal ? undefined : "_blank"}
                                rel={isInternal ? undefined : "noopener noreferrer"}
                              >
                                {link.label}
                              </a>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                    {faq.cta && (
                      <div className="help-notice" style={{ marginTop: "20px" }}>
                        <p style={{ margin: 0 }}>{faq.cta.text}</p>
                        <a
                          className="btn-primary"
                          style={{ marginTop: "14px" }}
                          href={buildLocalizedPath("/immigration-help", activeLang)}
                        >
                          {faq.cta.label}
                        </a>
                      </div>
                    )}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <section className="section-band" id="privacy">
        <div className="container prose-measure">
          <h2 className="editorial-heading">{t("resources.privacyHeading")}</h2>
          <p>{t("resources.privacyCopy")}</p>
        </div>
      </section>

      <VisitFormSection />
    </SiteLayout>
  );
}
