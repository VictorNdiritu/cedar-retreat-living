import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { DEFAULT_LANG, type SupportedLang } from "@/i18n";
import { cedarGallery, cedarVideos } from "@/lib/cedar-content";

const GALLERY_KEYS = [
  "livingRoom",
  "sittingArea",
  "writingNook",
  "bedroom",
  "veranda",
  "gardenPatio",
  "bathroom",
  "bathroomVanity",
  "hero",
] as const;

export function MediaPage({ lang = DEFAULT_LANG }: { lang?: SupportedLang }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    if (lightboxIndex === null) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % cedarGallery.length));
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + cedarGallery.length) % cedarGallery.length,
        );
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  const activePhoto = lightboxIndex !== null ? cedarGallery[lightboxIndex] : null;
  const activeKey = lightboxIndex !== null ? GALLERY_KEYS[lightboxIndex] : null;

  const videoTitles = [t("media.video1Title"), t("media.video2Title")];

  return (
    <SiteLayout lang={lang}>
      <section className="page-header-band">
        <div className="container">
          <h1>{t("media.headerTitle")}</h1>
          <p className="page-header-lead">{t("media.headerLead")}</p>
        </div>
      </section>

      <section className="section-band" aria-labelledby="videos-title">
        <div className="container">
          <h2 className="editorial-heading" id="videos-title">
            {t("media.videosHeading")}
          </h2>
          <p className="prose-measure" style={{ marginTop: "14px" }}>
            {t("media.videosIntro")}
          </p>

          <div className="video-grid">
            {cedarVideos.map((video, index) => {
              const title = videoTitles[index] ?? video.title;
              return (
                <figure key={video.src} className="video-figure">
                  <video
                    controls
                    playsInline
                    preload="metadata"
                    poster={video.poster}
                    aria-label={title}
                  >
                    <source src={video.src} type="video/mp4" />
                    {t("media.videoFallback")}
                  </video>
                  <figcaption>{title}</figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-band section-band-muted" aria-labelledby="photos-title">
        <div className="container">
          <h2 className="editorial-heading" id="photos-title">
            {t("media.galleryHeading")}
          </h2>
          <p className="prose-measure" style={{ marginTop: "14px" }}>
            {t("media.galleryIntro")}
          </p>

          <div className="gallery-grid-3">
            {cedarGallery.map((photo, index) => {
              const key = GALLERY_KEYS[index];
              const title = t(`media.galleryTitles.${key}`);
              const alt = t(`media.photoAlts.${key}`);
              return (
                <figure key={photo.title} className="photo-tile">
                  <button
                    type="button"
                    className="photo-tile-btn"
                    onClick={() => setLightboxIndex(index)}
                    aria-label={t("media.viewLarger", { title })}
                  >
                    <img src={photo.src} alt={alt} loading="lazy" />
                  </button>
                  <figcaption>{title}</figcaption>
                </figure>
              );
            })}
          </div>

          <p className="photo-placeholder-note" style={{ marginTop: "32px" }}>
            {t("media.photoNote")}
          </p>
        </div>
      </section>

      {activePhoto && activeKey && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={t(`media.galleryTitles.${activeKey}`)}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <img src={activePhoto.src} alt={t(`media.photoAlts.${activeKey}`)} />
            <div className="lightbox-bar">
              <div>
                <strong>{t(`media.galleryTitles.${activeKey}`)}</strong>
                <div style={{ fontSize: "15px", opacity: 0.8 }}>
                  {t(`media.photoAlts.${activeKey}`)}
                </div>
              </div>
              <div className="lightbox-controls">
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev - 1 + cedarGallery.length) % cedarGallery.length,
                    )
                  }
                >
                  {t("media.prev")}
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() =>
                    setLightboxIndex((prev) =>
                      prev === null ? null : (prev + 1) % cedarGallery.length,
                    )
                  }
                >
                  {t("media.next")}
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() => setLightboxIndex(null)}
                >
                  {t("media.close")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <VisitFormSection />
    </SiteLayout>
  );
}
