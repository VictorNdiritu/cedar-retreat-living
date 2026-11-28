import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Film, ImageIcon } from "lucide-react";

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
  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <p className="section-kicker section-kicker-light">
            <span /> Media &amp; Gallery
          </p>
          <h1>See Cedar Retreat Nanyuki for yourself.</h1>
          <p className="page-hero-lead">
            Explore video walkthroughs and photographs of our cottages, verandas, and mature
            gardens beneath Mount Kenya.
          </p>
        </div>
      </section>

      <section className="section-space" aria-labelledby="videos-title">
        <div className="container">
          <div className="living-heading-row">
            <div>
              <p className="section-kicker">
                <span /> <Film aria-hidden="true" /> Video walkthroughs
              </p>
              <h2 className="section-heading" id="videos-title">
                Walk through the grounds and spaces.
              </h2>
            </div>
            <p className="body-copy living-intro">
              Ideal for prospective residents and families in Nairobi or overseas who want a true
              feel for Cedar Retreat before visiting.
            </p>
          </div>

          <div className="video-grid">
            {cedarVideos.map((video) => (
              <figure key={video.src} className="video-card">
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

      <section className="living-section section-space" aria-labelledby="photos-title">
        <div className="container">
          <div className="living-heading-row">
            <div>
              <p className="section-kicker">
                <span /> <ImageIcon aria-hidden="true" /> Photo gallery
              </p>
              <h2 className="section-heading" id="photos-title">
                Residences, verandas, and garden spaces.
              </h2>
            </div>
            <p className="body-copy living-intro">
              Every photograph below is from Cedar Retreat Nanyuki.
            </p>
          </div>

          <div className="gallery-grid">
            {cedarGallery.map((photo) => (
              <figure key={photo.title} className="gallery-card">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <figcaption>{photo.title}</figcaption>
              </figure>
            ))}
          </div>

          <div className="section-action-row">
            <a className="text-link" href="/living">
              Explore cottages &amp; wellness <ArrowRight aria-hidden="true" />
            </a>
            <a className="text-link" href="/contact">
              Schedule an in-person tour <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <VisitFormSection
        heading="Ready to visit in person?"
        description="Email info@cedarretreat.org or arrange a personal tour beneath Mount Kenya."
      />
    </SiteLayout>
  );
}
