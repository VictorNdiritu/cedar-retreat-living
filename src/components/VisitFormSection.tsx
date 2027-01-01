import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import "@/i18n";
import { cedarContact } from "@/lib/cedar-content";

export function VisitFormSection({
  heading,
  description,
}: {
  heading?: string;
  description?: string;
}) {
  const { t } = useTranslation();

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

        <VisitRequestForm />
      </div>
    </section>
  );
}

export function VisitRequestForm() {
  const { t } = useTranslation();
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  async function handleVisitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmissionStatus("submitting");

    try {
      const response = await fetch("https://formspree.io/f/mdegrdoz", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setSubmissionStatus("success");
    } catch {
      setSubmissionStatus("error");
    }
  }

  return (
    <form
      className="visit-form-card"
      onSubmit={handleVisitRequest}
      aria-busy={submissionStatus === "submitting"}
    >
      <h3>{t("visitForm.formTitle")}</h3>
      <p className="visit-form-sub">{t("visitForm.formSubtitle")}</p>

      <input type="hidden" name="_subject" value="New Anderson Gardens visit request" />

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
        <span>{t("visitForm.emailFieldLabel")}</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t("visitForm.emailFieldPlaceholder")}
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
        <textarea name="message" rows={3} placeholder={t("visitForm.messagePlaceholder")} />
      </label>

      <button
        type="submit"
        className="btn-primary form-submit-btn"
        disabled={submissionStatus === "submitting"}
      >
        {submissionStatus === "submitting" ? t("visitForm.submitting") : t("visitForm.submit")}
      </button>

      <p
        className="form-note"
        role={submissionStatus === "error" ? "alert" : undefined}
        aria-live="polite"
      >
        {submissionStatus === "success"
          ? t("visitForm.successNote")
          : submissionStatus === "error"
            ? t("visitForm.errorNote")
            : t("visitForm.note")}
      </p>
    </form>
  );
}
