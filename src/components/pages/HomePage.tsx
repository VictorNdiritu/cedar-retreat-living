import { useTranslation } from "react-i18next";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { buildLocalizedPath, DEFAULT_LANG, type SupportedLang } from "@/i18n";
import { cedarGallery, cedarPhotos } from "@/lib/cedar-content";

export function HomePage({ lang = DEFAULT_LANG }: { lang?: SupportedLang }) {
  const { i18n, t } = useTranslation();
  const activeLang = (i18n.language as SupportedLang) || lang;

  const galleryStrip = [
    { key: "livingRoom", photo: cedarGallery[0] },
    { key: "bedroom", photo: cedarGallery[3] },
    { key: "veranda", photo: cedarGallery[4] },
    { key: "gardenPatio", photo: cedarGallery[5] },
  ] as const;

  return (
    <SiteLayout lang={lang}>
      {/* 1. Full-bleed hero photograph with overlapping editorial panel */}
      <section className="hero-editorial" aria-labelledby="hero-title">
        <div className="hero-image-wrap">
          <img
            className="cedar-fade-in"
            src={cedarPhotos.hero.src}
            alt={t("media.photoAlts.hero")}
            fetchPriority="high"
          />
        </div>
        <div className="container hero-panel-wrap">
          <div className="hero-panel">
            <h1 id="hero-title">{t("home.heroTitle")}</h1>
            <p className="hero-tagline-lead">{t("home.heroTagline")}</p>
            <p className="hero-panel-copy">{t("home.heroCopy")}</p>
            <div className="hero-panel-actions">
              <a className="btn-primary" href={buildLocalizedPath("/contact", activeLang)}>
                {t("nav.planVisit")}
              </a>
              <a className="quiet-link" href={buildLocalizedPath("/living", activeLang)}>
                {t("home.heroExplore")}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Welcome statement: alternating split text / photo */}
      <section className="section-band" aria-labelledby="welcome-title">
        <div className="container split-grid">
          <div className="prose-measure">
            <h2 className="editorial-heading" id="welcome-title">
              {t("home.welcomeHeading")}
            </h2>
            <p>{t("home.welcomeP1")}</p>
            <p>{t("home.welcomeP2")}</p>
            <p style={{ marginTop: "24px" }}>
              <a className="quiet-link" href={buildLocalizedPath("/about", activeLang)}>
                {t("home.welcomeLink")}
              </a>
            </p>
          </div>
          <div className="split-media">
            <figure>
              <img
                src={cedarPhotos.veranda.src}
                alt={t("media.photoAlts.veranda")}
                loading="lazy"
              />
              <figcaption>{t("home.verandaCaption")}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Editorial pull-quote band */}
      <section className="section-band section-band-forest" aria-label="Anderson Gardens philosophy">
        <div className="container pull-quote-wrap">
          <blockquote>{t("home.quote")}</blockquote>
          <cite>{t("home.quoteCite")}</cite>
        </div>
      </section>

      {/* 4. Living options preview: simple ruled list + photograph */}
      <section className="section-band" aria-labelledby="residences-title">
        <div className="container split-grid split-grid-reverse">
          <div>
            <h2 className="editorial-heading" id="residences-title">
              {t("home.residencesHeading")}
            </h2>
            <p className="prose-measure" style={{ marginTop: "16px" }}>
              {t("home.residencesIntro")}
            </p>

            <ul className="ruled-list">
              <li className="ruled-list-item">
                <h3>{t("home.residences.singleTitle")}</h3>
                <p>{t("home.residences.singleDesc")}</p>
              </li>
              <li className="ruled-list-item">
                <h3>{t("home.residences.oneBedTitle")}</h3>
                <p>{t("home.residences.oneBedDesc")}</p>
              </li>
              <li className="ruled-list-item">
                <h3>{t("home.residences.rondavelTitle")}</h3>
                <p>{t("home.residences.rondavelDesc")}</p>
              </li>
              <li className="ruled-list-item">
                <h3>{t("home.residences.guestTitle")}</h3>
                <p>{t("home.residences.guestDesc")}</p>
              </li>
            </ul>

            <p style={{ marginTop: "24px" }}>
              <a className="quiet-link" href={buildLocalizedPath("/living", activeLang)}>
                {t("home.residencesLink")}
              </a>
            </p>
          </div>

          <div className="split-media">
            <figure>
              <img
                src={cedarPhotos.livingRoom.src}
                alt={t("media.photoAlts.livingRoom")}
                loading="lazy"
              />
              <figcaption>{t("home.livingRoomCaption")}</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5. Wellness, Healthcare & Family Life (merged once, alternating layout) */}
      <section className="section-band section-band-muted" aria-labelledby="wellness-family-title">
        <div className="container">
          <div className="prose-measure">
            <h2 className="editorial-heading" id="wellness-family-title">
              {t("home.wellnessFamilyHeading")}
            </h2>
          </div>

          <div className="editorial-cols-2">
            <div className="editorial-col">
              <h3>{t("home.wellnessTitle")}</h3>
              <p>{t("home.wellnessCopy")}</p>
              <p style={{ marginTop: "16px" }}>
                <a className="quiet-link" href={buildLocalizedPath("/resources", activeLang)}>
                  {t("home.wellnessLink")}
                </a>
              </p>
            </div>

            <div className="editorial-col">
              <h3>{t("home.familyTitle")}</h3>
              <p>{t("home.familyCopy")}</p>
              <p style={{ marginTop: "16px" }}>
                <a className="quiet-link" href={buildLocalizedPath("/activities", activeLang)}>
                  {t("home.familyLink")}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Gallery strip */}
      <section className="section-band" aria-labelledby="gallery-strip-title">
        <div className="container">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "baseline",
              gap: "16px",
            }}
          >
            <h2 className="editorial-heading" id="gallery-strip-title">
              {t("home.galleryHeading")}
            </h2>
            <a className="quiet-link" href={buildLocalizedPath("/media", activeLang)}>
              {t("home.galleryLink")}
            </a>
          </div>

          <div className="gallery-strip">
            {galleryStrip.map((item) => (
              <figure key={item.key} className="photo-tile">
                <img
                  src={item.photo.src}
                  alt={t(`media.photoAlts.${item.key}`)}
                  loading="lazy"
                />
                <figcaption>{t(`media.galleryTitles.${item.key}`)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Visit CTA with form */}
      <VisitFormSection />
    </SiteLayout>
  );
}
