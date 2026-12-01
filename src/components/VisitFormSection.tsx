import type { FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { cedarContact } from "@/lib/cedar-content";

export function VisitFormSection({
  heading,
  description,
}: {
  heading?: string;
  description?: string;
}) {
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
    <section className="section-band section-band-forest" id="visit" aria-labelledby="visit-title">
      <div className="container visit-grid">
        <div>
          <h2 className="editorial-heading" id="visit-title">
            {heading ?? t("visitForm.defaultHeading")}
          </h2>
          <p style={{ marginTop: "18px", maxWidth: "46ch", opacity: 0.9 }}>
            {description ?? t("visitForm.defaultDescription")}
          </p>

          <ul className="visit-contact-list">
            <li>
              <small>{t("visitForm.telLabel")}</small>
              <a href={`tel:${cedarContact.phoneLink}`}>{cedarContact.phoneNumber}</a>
            </li>
            <li>
              <small>{t("visitForm.emailLabel")}</small>
              <a href={`mailto:${cedarContact.email}`}>{cedarContact.email}</a>
            </li>
            <li>
              <small>{t("visitForm.locationLabel")}</small>
              <strong>{t("visitForm.locationValue")}</strong>
            </li>
          </ul>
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
  );
}
