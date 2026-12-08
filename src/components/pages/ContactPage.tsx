import { useTranslation } from "react-i18next";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitRequestForm } from "@/components/VisitFormSection";
import { DEFAULT_LANG, type SupportedLang } from "@/i18n";
import { cedarContact } from "@/lib/cedar-content";

export function ContactPage({ lang = DEFAULT_LANG }: { lang?: SupportedLang }) {
  const { t } = useTranslation();

  return (
    <SiteLayout lang={lang}>
      <section className="page-header-band">
        <div className="container">
          <h1>{t("contact.headerTitle")}</h1>
          <p className="page-header-lead">{t("contact.headerLead")}</p>
        </div>
      </section>

      <section className="section-band">
        <div className="container visit-grid">
          <div>
            <h2 className="editorial-heading">{t("contact.directHeading")}</h2>
            <ul className="ruled-list" style={{ marginTop: "24px" }}>
              <li className="ruled-list-item">
                <h3>{t("contact.telTitle")}</h3>
                <p>
                  <a className="quiet-link" href={`tel:${cedarContact.phoneLink}`}>
                    {cedarContact.phoneNumber}
                  </a>
                </p>
              </li>
              <li className="ruled-list-item">
                <h3>{t("contact.emailTitle")}</h3>
                <p>
                  <a className="quiet-link" href={`mailto:${cedarContact.email}`}>
                    {cedarContact.email}
                  </a>
                </p>
              </li>
              <li className="ruled-list-item">
                <h3>{t("contact.waTitle")}</h3>
                <p>
                  <a
                    className="quiet-link"
                    href={`https://wa.me/${cedarContact.whatsappLink}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("contact.waLink")}
                  </a>
                </p>
              </li>
              <li className="ruled-list-item">
                <h3>{t("contact.addressTitle")}</h3>
                <p>{t("visitForm.locationValue")}</p>
                <p>{t("contact.travelNote")}</p>
                <p style={{ marginTop: "8px" }}>
                  <a
                    className="quiet-link"
                    href={cedarContact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t("contact.mapsLink")}
                  </a>
                </p>
              </li>
            </ul>

            <iframe
              className="map-frame"
              title={t("contact.mapIframeTitle")}
              src="https://www.openstreetmap.org/export/embed.html?bbox=37.02%2C-0.04%2C37.12%2C0.06&layer=mapnik"
              loading="lazy"
            />
          </div>

          <VisitRequestForm />
        </div>
      </section>
    </SiteLayout>
  );
}
