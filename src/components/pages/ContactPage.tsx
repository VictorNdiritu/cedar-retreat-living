import type { FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { SiteLayout } from "@/components/SiteLayout";
import { DEFAULT_LANG, type SupportedLang } from "@/i18n";
import { cedarContact } from "@/lib/cedar-content";

export function ContactPage({ lang = DEFAULT_LANG }: { lang?: SupportedLang }) {
  const { t } = useTranslation();

  function handleVisitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const visitorPhone = String(formData.get("phone") ?? "").trim();
    const relationship = String(formData.get("relationship") ?? "").trim();
    const visitDate = String(formData.get("visit-date") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const request = [
      t("visitForm.waGreeting"),
      t("visitForm.waName", { name }),
      t("visitForm.waPhone", { phone: visitorPhone }),
      relationship ? t("visitForm.waFor", { forWho: relationship }) : "",
      visitDate ? t("visitForm.waDate", { date: visitDate }) : "",
      message ? t("visitForm.waMessage", { message }) : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${cedarContact.whatsappLink}?text=${encodeURIComponent(request)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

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
                    href="https://maps.google.com/?q=Nanyuki,Kenya"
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

          <form className="visit-form-card" onSubmit={handleVisitRequest}>
            <h3>{t("visitForm.formTitle")}</h3>
            <p className="visit-form-sub">{t("visitForm.formSubtitle")}</p>

            <label className="form-field">
              <span>{t("visitForm.nameLabel")}</span>
              <input
                name="name"
                type="text"
                autoComplete="name"
                placeholder={t("visitForm.namePlaceholder")}
                required
              />
            </label>

            <label className="form-field">
              <span>{t("visitForm.phoneLabel")}</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder={t("visitForm.phonePlaceholder")}
                required
              />
            </label>

            <label className="form-field">
              <span>
                {t("visitForm.forLabel")} <em>{t("visitForm.optional")}</em>
              </span>
              <select name="relationship" defaultValue="">
                <option value="">{t("visitForm.forSelect")}</option>
                <option value={t("visitForm.forSelf")}>{t("visitForm.forSelf")}</option>
                <option value={t("visitForm.forParent")}>{t("visitForm.forParent")}</option>
                <option value={t("visitForm.forCouple")}>{t("visitForm.forCouple")}</option>
              </select>
            </label>

            <label className="form-field">
              <span>
                {t("visitForm.dateLabel")} <em>{t("visitForm.optional")}</em>
              </span>
              <input name="visit-date" type="date" />
            </label>

            <label className="form-field">
              <span>
                {t("visitForm.messageLabel")} <em>{t("visitForm.optional")}</em>
              </span>
              <textarea
                name="message"
                rows={3}
                placeholder={t("visitForm.messagePlaceholder")}
              />
            </label>

            <button type="submit" className="btn-primary form-submit-btn">
              {t("visitForm.submit")}
            </button>

            <p className="form-note">{t("visitForm.note")}</p>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
