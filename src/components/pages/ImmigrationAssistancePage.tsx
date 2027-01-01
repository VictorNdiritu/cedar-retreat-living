import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import { SiteLayout } from "@/components/SiteLayout";
import { buildLocalizedPath, DEFAULT_LANG, type SupportedLang } from "@/i18n";
import { cedarContact } from "@/lib/cedar-content";

export function ImmigrationAssistancePage({ lang = DEFAULT_LANG }: { lang?: SupportedLang }) {
  const { i18n, t } = useTranslation();
  const activeLang = (i18n.language as SupportedLang) || lang;
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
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
    <SiteLayout lang={lang}>
      <section className="page-header-band">
        <div className="container">
          <h1>{t("immigration.headerTitle")}</h1>
          <p className="page-header-lead">{t("immigration.headerLead")}</p>
        </div>
      </section>

      <section className="section-band">
        <div className="container visit-grid">
          <div className="prose-measure">
            <h2 className="editorial-heading">{t("immigration.infoHeading")}</h2>
            <p>{t("immigration.infoP1")}</p>
            <p>{t("immigration.infoP2")}</p>

            <div className="photo-placeholder-note" style={{ marginTop: "24px" }}>
              <strong>{t("immigration.disclosureTitle")}</strong>{" "}
              {t("immigration.disclosureBody")}
            </div>

            <p style={{ marginTop: "24px" }}>
              <a
                className="quiet-link"
                href={`${buildLocalizedPath("/resources", activeLang)}#faqs`}
              >
                {t("immigration.backToFaqs")}
              </a>
            </p>
            <p style={{ marginTop: "8px" }}>
              <a className="quiet-link" href={`mailto:${cedarContact.email}`}>
                {cedarContact.email}
              </a>
            </p>
          </div>

          <form
            className="visit-form-card"
            onSubmit={handleSubmit}
            aria-busy={submissionStatus === "submitting"}
          >
            <h3>{t("immigration.formTitle")}</h3>
            <p className="visit-form-sub">{t("immigration.formSubtitle")}</p>

            <input
              type="hidden"
              name="_subject"
              value="New Anderson Gardens immigration assistance enquiry"
            />

            <label className="form-field">
              <span>{t("immigration.nameLabel")}</span>
              <input
                name="name"
                type="text"
                autoComplete="name"
                placeholder={t("visitForm.namePlaceholder")}
                required
              />
            </label>

            <label className="form-field">
              <span>{t("immigration.emailLabel")}</span>
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder={t("visitForm.emailFieldPlaceholder")}
                required
              />
            </label>

            <label className="form-field">
              <span>{t("immigration.phoneLabel")}</span>
              <input
                name="phone"
                type="tel"
                autoComplete="tel"
                placeholder={t("visitForm.phonePlaceholder")}
                required
              />
            </label>

            <label className="form-field">
              <span>{t("immigration.nationalityLabel")}</span>
              <input
                name="nationality"
                type="text"
                autoComplete="country-name"
                placeholder={t("immigration.nationalityPlaceholder")}
                required
              />
            </label>

            <label className="form-field">
              <span>{t("immigration.statusLabel")}</span>
              <select name="immigrationStatus" defaultValue="" required>
                <option value="" disabled>
                  {t("immigration.selectOption")}
                </option>
                <option value={t("immigration.statusAbroad")}>
                  {t("immigration.statusAbroad")}
                </option>
                <option value={t("immigration.statusVisitor")}>
                  {t("immigration.statusVisitor")}
                </option>
                <option value={t("immigration.statusPermit")}>
                  {t("immigration.statusPermit")}
                </option>
                <option value={t("immigration.statusCitizen")}>
                  {t("immigration.statusCitizen")}
                </option>
                <option value={t("immigration.statusUnsure")}>
                  {t("immigration.statusUnsure")}
                </option>
              </select>
            </label>

            <label className="form-field">
              <span>{t("immigration.stayLabel")}</span>
              <select name="stayDuration" defaultValue="" required>
                <option value="" disabled>
                  {t("immigration.selectOption")}
                </option>
                <option value={t("immigration.stayShort")}>{t("immigration.stayShort")}</option>
                <option value={t("immigration.stayMedium")}>
                  {t("immigration.stayMedium")}
                </option>
                <option value={t("immigration.stayLong")}>{t("immigration.stayLong")}</option>
              </select>
            </label>

            <label className="form-field">
              <span>
                {t("immigration.permitLabel")} <em>{t("visitForm.optional")}</em>
              </span>
              <select name="permitInterest" defaultValue="">
                <option value="">{t("immigration.selectOption")}</option>
                <option value={t("immigration.permitClassK")}>
                  {t("immigration.permitClassK")}
                </option>
                <option value={t("immigration.permitDependant")}>
                  {t("immigration.permitDependant")}
                </option>
                <option value={t("immigration.permitVisitor")}>
                  {t("immigration.permitVisitor")}
                </option>
                <option value={t("immigration.permitAssessment")}>
                  {t("immigration.permitAssessment")}
                </option>
              </select>
            </label>

            <label className="form-field">
              <span>
                {t("immigration.notesLabel")} <em>{t("visitForm.optional")}</em>
              </span>
              <textarea
                name="notes"
                rows={3}
                placeholder={t("immigration.notesPlaceholder")}
              />
            </label>

            <label className="form-checkbox-field">
              <input name="legalConsent" type="checkbox" value="agreed" required />
              <span>{t("immigration.consentLabel")}</span>
            </label>

            <button
              type="submit"
              className="btn-primary form-submit-btn"
              disabled={submissionStatus === "submitting"}
            >
              {submissionStatus === "submitting"
                ? t("visitForm.submitting")
                : t("immigration.submit")}
            </button>

            <p
              className="form-note"
              role={submissionStatus === "error" ? "alert" : undefined}
              aria-live="polite"
            >
              {submissionStatus === "success"
                ? t("immigration.successNote")
                : submissionStatus === "error"
                  ? t("visitForm.errorNote")
                  : t("immigration.formNote")}
            </p>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
