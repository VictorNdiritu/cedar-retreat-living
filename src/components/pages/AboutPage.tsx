import { useTranslation } from "react-i18next";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { buildLocalizedPath, DEFAULT_LANG, type SupportedLang } from "@/i18n";
import { cedarPhotos } from "@/lib/cedar-content";

export function AboutPage({ lang = DEFAULT_LANG }: { lang?: SupportedLang }) {
  const { i18n, t } = useTranslation();
  const activeLang = (i18n.language as SupportedLang) || lang;

  return (
    <SiteLayout lang={lang}>
      <section className="page-header-band">
        <div className="container">
          <h1>{t("about.headerTitle")}</h1>
          <p className="page-header-lead">{t("about.headerLead")}</p>
        </div>
      </section>

      <section className="section-band">
        <div className="container split-grid">
          <div className="prose-measure">
            <h2 className="editorial-heading">{t("about.storyHeading")}</h2>
            <p>{t("about.storyP1")}</p>
            <p>{t("about.storyP2")}</p>
            <p style={{ marginTop: "24px" }}>
              <a className="quiet-link" href={buildLocalizedPath("/living", activeLang)}>
                {t("about.storyLink")}
              </a>
            </p>
          </div>
          <div className="split-media">
            <figure>
              <img
                src={cedarPhotos.gardenPatio.src}
                alt={t("media.photoAlts.gardenPatio")}
                loading="lazy"
              />
              <figcaption>{t("about.gardenCaption")}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-band section-band-muted">
        <div className="container">
          <h2 className="editorial-heading">{t("about.locationHeading")}</h2>

          <div className="editorial-cols-2">
            <div className="editorial-col">
              <h3>{t("about.nanyukiTitle")}</h3>
              <p>{t("about.nanyukiCopy")}</p>
            </div>

            <div className="editorial-col">
              <h3>{t("about.accessTitle")}</h3>
              <p>{t("about.accessCopy")}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="container">
          <h2 className="editorial-heading">{t("about.pillarsHeading")}</h2>
          <p className="prose-measure" style={{ marginTop: "16px" }}>
            {t("about.pillarsIntro")}
          </p>

          <div className="editorial-cols-3">
            <div className="editorial-col">
              <h3>{t("about.pillar1Title")}</h3>
              <p>{t("about.pillar1Copy")}</p>
            </div>
            <div className="editorial-col">
              <h3>{t("about.pillar2Title")}</h3>
              <p>{t("about.pillar2Copy")}</p>
            </div>
            <div className="editorial-col">
              <h3>{t("about.pillar3Title")}</h3>
              <p>{t("about.pillar3Copy")}</p>
            </div>
          </div>
        </div>
      </section>

      <VisitFormSection />
    </SiteLayout>
  );
}
