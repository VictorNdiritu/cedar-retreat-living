import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { cedarGallery, cedarVideos } from "@/lib/cedar-content";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/media")({
  component: MediaPage,
  head: () =>
    cedarPageMeta(
      "Photos & Videos | Cedar Retreat Nanyuki – Retirement Living",
      "View real photos and video walkthroughs of Cedar Retreat Nanyuki—our cottages, verandas, bathrooms, and tranquil gardens beneath Mount Kenya.",
      "/media",
    ),
});

function MediaPage() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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

  return (
    <SiteLayout>
      <section className="page-header-band">
        <div className="container">
          <h1>Photos &amp; Video Walkthroughs</h1>
          <p className="page-header-lead">
            Explore Cedar Retreat Nanyuki—especially helpful for adult children and families
            reviewing residences from Nairobi or abroad.
          </p>
        </div>
      </section>

      <section className="section-band" aria-labelledby="videos-title">
        <div className="container">
          <h2 className="editorial-heading" id="videos-title">
            Video Walkthroughs
          </h2>
          <p className="prose-measure" style={{ marginTop: "14px" }}>
            Walk through the grounds, verandas, and residences at Cedar Retreat Nanyuki.
          </p>

          <div className="video-grid">
            {cedarVideos.map((video) => (
              <figure key={video.src} className="video-figure">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={video.poster}
                  aria-label={video.title}
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support video playback.
                </video>
                <figcaption>{video.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="section-band section-band-muted" aria-labelledby="photos-title">
        <div className="container">
          <h2 className="editorial-heading" id="photos-title">
            Photo Gallery
          </h2>
          <p className="prose-measure" style={{ marginTop: "14px" }}>
            Select any photograph to view it in full size.
          </p>

          <div className="gallery-grid-3">
            {cedarGallery.map((photo, index) => (
              <figure key={photo.title} className="photo-tile">
                <button
                  type="button"
                  className="photo-tile-btn"
                  onClick={() => setLightboxIndex(index)}
                  aria-label={`View larger image: ${photo.title}`}
                >
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                </button>
                <figcaption>{photo.title}</figcaption>
              </figure>
            ))}
          </div>

          <p className="photo-placeholder-note" style={{ marginTop: "32px" }}>
            Photography note: Additional professional photographs of the heated swimming pool,
            wellness centre, and Signature Rondavel Cottages are planned for future addition.
          </p>
        </div>
      </section>

      {activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(null)}
        >
          <div className="lightbox-frame" onClick={(e) => e.stopPropagation()}>
            <img src={activePhoto.src} alt={activePhoto.alt} />
            <div className="lightbox-bar">
              <div>
                <strong>{activePhoto.title}</strong>
                <div style={{ fontSize: "15px", opacity: 0.8 }}>{activePhoto.alt}</div>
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
                  Previous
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
                  Next
                </button>
                <button
                  type="button"
                  className="lightbox-btn"
                  onClick={() => setLightboxIndex(null)}
                >
                  Close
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
