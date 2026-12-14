import { useState, type FormEvent } from "react";
import { useTranslation } from "react-i18next";

import "@/i18n";
import { SiteLayout } from "@/components/SiteLayout";
import { buildLocalizedPath, DEFAULT_LANG, type SupportedLang } from "@/i18n";
import { cedarContact } from "@/lib/cedar-content";

// Reuses the existing Cedar Formspree inbox. Swap for a dedicated form ID if
// immigration requests should land somewhere else.
export const IMMIGRATION_FORM_ENDPOINT = "https://formspree.io/f/mdegrdoz";

export function ImmigrationHelpPage({ lang = DEFAULT_LANG }: { lang?: SupportedLang }) {
  const { i18n, t } = useTranslation();
  const activeLang = (i18n.language as SupportedLang) || lang;

  return (
    <SiteLayout lang={lang}>
      <section className="page-header-band">
        <div className="container">
          <h1>{t("immigrationHelp.headerTitle")}</h1>
          <p className="page-header-lead">{t("immigrationHelp.headerLead")}</p>
        </div>
      </section>

      <section className="section-band" id="immigration-help">
        <div className="container visit-grid">
          <div>
            <p>
              <a
                className="quiet-link"
                href={`${buildLocalizedPath("/resources", activeLang)}#faqs`}
              >
                {t("immigrationHelp.backLink")}
              </a>
            </p>

            <div className="help-notice" role="note" style={{ marginTop: "20px" }}>
              <h2 className="help-notice-title">{t("immigrationHelp.noticeTitle")}</h2>
              <p>{t("immigrationHelp.noticeBody1")}</p>
              <p>{t("immigrationHelp.noticeBody2")}</p>
            </div>

            <h3 style={{ marginTop: "32px" }}>{t("immigrationHelp.nextTitle")}</h3>
            <p className="prose-measure" style={{ marginTop: "8px" }}>
              {t("immigrationHelp.nextBody")}
            </p>
            <p style={{ marginTop: "20px" }}>
              <a className="quiet-link" href={`tel:${cedarContact.phoneLink}`}>
                {cedarContact.phoneNumber}
              </a>
            </p>
            <p style={{ marginTop: "6px" }}>
              <a className="quiet-link" href={`mailto:${cedarContact.email}`}>
                {cedarContact.email}
              </a>
            </p>
          </div>

          <ImmigrationHelpForm />
        </div>
      </section>
    </SiteLayout>
  );
}

export function ImmigrationHelpForm() {
  const { t } = useTranslation();
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("submitting");

    try {
      const response = await fetch(IMMIGRATION_FORM_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  const optional = <em>{t("immigrationHelp.optional")}</em>;

  return (
    <form className="visit-form-card" onSubmit={handleSubmit} aria-busy={status === "submitting"}>
      <h3>{t("immigrationHelp.formTitle")}</h3>
      <p className="visit-form-sub">{t("immigrationHelp.formSubtitle")}</p>

      <input type="hidden" name="_subject" value="New Cedar Retreat immigration help request" />
      <input type="hidden" name="form_type" value="immigration-help" />
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        style={{ display: "none" }}
      />

      <label className="form-field">
        <span>{t("immigrationHelp.nameLabel")}</span>
        <input
          name="name"
          type="text"
          autoComplete="name"
          placeholder={t("immigrationHelp.namePlaceholder")}
          required
        />
      </label>

      <label className="form-field">
        <span>{t("immigrationHelp.emailLabel")}</span>
        <input
          name="email"
          type="email"
          autoComplete="email"
          placeholder={t("immigrationHelp.emailPlaceholder")}
          required
        />
      </label>

      <label className="form-field">
        <span>
          {t("immigrationHelp.phoneLabel")} {optional}
        </span>
        <input
          name="phone"
          type="tel"
          autoComplete="tel"
          placeholder={t("immigrationHelp.phonePlaceholder")}
        />
      </label>

      <label className="form-field">
        <span>
          {t("immigrationHelp.forLabel")} {optional}
        </span>
        <select name="enquiring_for" defaultValue="">
          <option value="">{t("immigrationHelp.forSelect")}</option>
          <option value={t("immigrationHelp.forSelf")}>{t("immigrationHelp.forSelf")}</option>
          <option value={t("immigrationHelp.forCouple")}>{t("immigrationHelp.forCouple")}</option>
          <option value={t("immigrationHelp.forParent")}>{t("immigrationHelp.forParent")}</option>
        </select>
      </label>

      <label className="form-field">
        <span>{t("immigrationHelp.nationalityLabel")}</span>
        <input
          name="nationality"
          type="text"
          placeholder={t("immigrationHelp.nationalityPlaceholder")}
          required
        />
      </label>

      <label className="form-field">
        <span>
          {t("immigrationHelp.residenceLabel")} {optional}
        </span>
        <input
          name="country_of_residence"
          type="text"
          autoComplete="country-name"
          placeholder={t("immigrationHelp.residencePlaceholder")}
        />
      </label>

      <label className="form-field">
        <span>{t("immigrationHelp.statusLabel")}</span>
        <select name="current_status" defaultValue="" required>
          <option value="">{t("immigrationHelp.statusSelect")}</option>
          <option value={t("immigrationHelp.statusNotInKenya")}>
            {t("immigrationHelp.statusNotInKenya")}
          </option>
          <option value={t("immigrationHelp.statusVisitor")}>
            {t("immigrationHelp.statusVisitor")}
          </option>
          <option value={t("immigrationHelp.statusPermit")}>
            {t("immigrationHelp.statusPermit")}
          </option>
          <option value={t("immigrationHelp.statusUnsure")}>
            {t("immigrationHelp.statusUnsure")}
          </option>
        </select>
      </label>

      <label className="form-field">
        <span>
          {t("immigrationHelp.permitLabel")} {optional}
        </span>
        <input
          name="visa_or_permit"
          type="text"
          placeholder={t("immigrationHelp.permitPlaceholder")}
        />
      </label>

      <label className="form-field">
        <span>
          {t("immigrationHelp.stayLabel")} {optional}
        </span>
        <select name="intended_stay" defaultValue="">
          <option value="">{t("immigrationHelp.staySelect")}</option>
          <option value={t("immigrationHelp.stayShort")}>{t("immigrationHelp.stayShort")}</option>
          <option value={t("immigrationHelp.stayMedium")}>{t("immigrationHelp.stayMedium")}</option>
          <option value={t("immigrationHelp.stayLong")}>{t("immigrationHelp.stayLong")}</option>
          <option value={t("immigrationHelp.stayUnsure")}>{t("immigrationHelp.stayUnsure")}</option>
        </select>
      </label>

      <label className="form-field">
        <span>
          {t("immigrationHelp.situationLabel")} {optional}
        </span>
        <textarea
          name="situation"
          rows={4}
          placeholder={t("immigrationHelp.situationPlaceholder")}
        />
      </label>

      <label className="form-consent">
        <input type="checkbox" name="third_party_consent" value="yes" required />
        <span>{t("immigrationHelp.consentLabel")}</span>
      </label>

      <button
        type="submit"
        className="btn-primary form-submit-btn"
        disabled={status === "submitting"}
      >
        {status === "submitting" ? t("immigrationHelp.submitting") : t("immigrationHelp.submit")}
      </button>

      <p className="form-note" role={status === "error" ? "alert" : undefined} aria-live="polite">
        {status === "success"
          ? t("immigrationHelp.successNote")
          : status === "error"
            ? t("immigrationHelp.errorNote")
            : t("immigrationHelp.note")}
      </p>
    </form>
  );
}
