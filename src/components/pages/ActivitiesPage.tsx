import { useTranslation } from "react-i18next";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { DEFAULT_LANG, type SupportedLang } from "@/i18n";
import { cedarPhotos } from "@/lib/cedar-content";

export function ActivitiesPage({ lang = DEFAULT_LANG }: { lang?: SupportedLang }) {
  const { t } = useTranslation();

  return (
    <SiteLayout lang={lang}>
      <section className="page-header-band">
        <div className="container">
          <h1>{t("activities.headerTitle")}</h1>
          <p className="page-header-lead">{t("activities.headerLead")}</p>
        </div>
      </section>

      <section className="section-band">
        <div className="container split-grid">
          <div className="prose-measure">
            <h2 className="editorial-heading">{t("activities.everydayHeading")}</h2>
            <p>{t("activities.everydayCopy")}</p>
            <ul className="ruled-list">
              <li className="ruled-list-item">
                <h3>{t("activities.poolTitle")}</h3>
                <p>{t("activities.poolDesc")}</p>
              </li>
              <li className="ruled-list-item">
                <h3>{t("activities.clubsTitle")}</h3>
                <p>{t("activities.clubsDesc")}</p>
              </li>
              <li className="ruled-list-item">
                <h3>{t("activities.familyTitle")}</h3>
                <p>{t("activities.familyDesc")}</p>
              </li>
              <li className="ruled-list-item">
                <h3>{t("activities.gardeningTitle")}</h3>
                <p>{t("activities.gardeningDesc")}</p>
              </li>
            </ul>
          </div>
          <div className="split-media">
            <figure>
              <img
                src={cedarPhotos.writingNook.src}
                alt={t("media.photoAlts.writingNook")}
                loading="lazy"
              />
              <figcaption>{t("activities.nookCaption")}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-band section-band-muted">
        <div className="container split-grid split-grid-reverse">
          <div className="prose-measure">
            <h2 className="editorial-heading">{t("activities.excursionsHeading")}</h2>
            <p>{t("activities.excursionsCopy")}</p>
            <ul className="ruled-list">
              <li className="ruled-list-item">
                <h3>{t("activities.parksTitle")}</h3>
                <p>{t("activities.parksDesc")}</p>
              </li>
              <li className="ruled-list-item">
                <h3>{t("activities.localTitle")}</h3>
                <p>{t("activities.localDesc")}</p>
              </li>
            </ul>
          </div>

          <div className="split-media">
            <figure>
              <img src={cedarPhotos.hero.src} alt={t("media.photoAlts.hero")} loading="lazy" />
              <figcaption>{t("activities.outdoorsCaption")}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <VisitFormSection />
    </SiteLayout>
  );
}
