import { useTranslation } from "react-i18next";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { buildLocalizedPath, DEFAULT_LANG, type SupportedLang } from "@/i18n";
import { cedarPhotos } from "@/lib/cedar-content";

interface CottageItem {
  title: string;
  description: string;
  specs: string[];
}

export function LivingOptionsPage({ lang = DEFAULT_LANG }: { lang?: SupportedLang }) {
  const { i18n, t } = useTranslation();
  const activeLang = (i18n.language as SupportedLang) || lang;

  const cottages = t("living.cottages", { returnObjects: true }) as CottageItem[];
  const cottagePhotos = [
    { src: cedarPhotos.bedroom.src, alt: t("media.photoAlts.bedroom") },
    { src: cedarPhotos.livingRoom.src, alt: t("media.photoAlts.livingRoom") },
    { src: cedarPhotos.veranda.src, alt: t("media.photoAlts.veranda") },
    { src: cedarPhotos.sittingArea.src, alt: t("media.photoAlts.sittingArea") },
    { src: cedarPhotos.writingNook.src, alt: t("media.photoAlts.writingNook") },
  ];

  return (
    <SiteLayout lang={lang}>
      <section className="page-header-band">
        <div className="container">
          <h1>{t("living.headerTitle")}</h1>
          <p className="page-header-lead">{t("living.headerLead")}</p>
        </div>
      </section>

      <section className="section-band">
        <div className="container">
          <div className="cottage-rows">
            {cottages.map((cottage, index) => {
              const photo = cottagePhotos[index] ?? cottagePhotos[0];
              return (
                <article
                  key={cottage.title}
                  className={index % 2 === 1 ? "cottage-row cottage-row-reverse" : "cottage-row"}
                >
                  <div className="cottage-photo">
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </div>
                  <div className="cottage-details">
                    <h2>{cottage.title}</h2>
                    <p>{cottage.description}</p>
                    <ul className="spec-list">
                      {cottage.specs.map((spec) => (
                        <li key={spec}>{spec}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="photo-placeholder-note">
            {t("living.photoNote")}{" "}
            <a
              className="quiet-link"
              href={buildLocalizedPath("/media", activeLang)}
              style={{ minHeight: "auto" }}
            >
              {t("living.photoNoteLink")}
            </a>
          </p>
        </div>
      </section>

      <section className="section-band section-band-muted">
        <div className="container">
          <h2 className="editorial-heading">{t("living.wellnessHeading")}</h2>
          <p className="prose-measure" style={{ marginTop: "16px" }}>
            {t("living.wellnessIntro")}
          </p>

          <div className="editorial-cols-2">
            <div>
              <ul className="ruled-list">
                <li className="ruled-list-item">
                  <h3>{t("living.poolTitle")}</h3>
                  <p>{t("living.poolDesc")}</p>
                </li>
                <li className="ruled-list-item">
                  <h3>{t("living.centreTitle")}</h3>
                  <p>{t("living.centreDesc")}</p>
                </li>
              </ul>
            </div>
            <div>
              <ul className="ruled-list">
                <li className="ruled-list-item">
                  <h3>{t("living.nursingTitle")}</h3>
                  <p>{t("living.nursingDesc")}</p>
                </li>
                <li className="ruled-list-item">
                  <h3>{t("living.hospitalTitle")}</h3>
                  <p>{t("living.hospitalDesc")}</p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <VisitFormSection heading={t("living.visitHeading")} description={t("living.visitDesc")} />
    </SiteLayout>
  );
}
