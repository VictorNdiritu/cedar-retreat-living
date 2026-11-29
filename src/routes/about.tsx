import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { cedarPhotos } from "@/lib/cedar-content";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () =>
    cedarPageMeta(
      "About Us | Cedar Retreat Nanyuki – Retirement Living",
      "Learn about Cedar Retreat Nanyuki—a private luxury retirement community beneath Mount Kenya combining nature, hospitality, wellness, and cosmopolitan convenience.",
      "/about",
    ),
});

function AboutPage() {
  return (
    <SiteLayout>
      <section className="page-header-band">
        <div className="container">
          <h1>Retire Well. Live Fully. Beneath Mount Kenya.</h1>
          <p className="page-header-lead">
            Welcome to Cedar Retreat Nanyuki, a private luxury retirement community thoughtfully
            designed for active adults seeking comfort, independence, wellness, and meaningful
            connections in one of Africa’s most beautiful destinations.
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="container split-grid">
          <div className="prose-measure">
            <h2 className="editorial-heading">This is not a retirement home.</h2>
            <p>
              It is a place where independence is celebrated, wellbeing is nurtured, and every day
              offers new opportunities to connect, explore, and enjoy life.
            </p>
            <p>
              At Cedar Retreat, retirement is reimagined as a time of freedom, discovery, and
              personal fulfillment. Residents enjoy the peace and security of a professionally
              managed community while maintaining the privacy and dignity of their own residence.
              Surrounded by mature gardens, indigenous trees, and beautiful open spaces, the
              environment encourages healthy living, relaxation, and a deep connection with nature.
            </p>
            <p style={{ marginTop: "24px" }}>
              <a className="quiet-link" href="/living">
                Explore cottages &amp; wellness facilities
              </a>
            </p>
          </div>
          <div className="split-media">
            <figure>
              <img
                src={cedarPhotos.gardenPatio.src}
                alt={cedarPhotos.gardenPatio.alt}
                loading="lazy"
              />
              <figcaption>Outdoor seating among mature trees and garden plants</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-band section-band-muted">
        <div className="container">
          <h2 className="editorial-heading">Cosmopolitan Nanyuki &amp; Air Accessibility</h2>

          <div className="editorial-cols-2">
            <div className="editorial-col">
              <h3>Life in Nanyuki</h3>
              <p>
                Cedar Retreat benefits from its location within Nanyuki, one of Kenya’s most
                attractive and cosmopolitan towns. Residents enjoy access to banking services,
                shopping centres, pharmacies, restaurants, healthcare facilities, and professional
                services, all within a short distance of the community. The area is home to a
                vibrant international population that includes expatriates, conservation
                professionals, business leaders, entrepreneurs, and retirees from around the world,
                creating a welcoming and culturally diverse environment.
              </p>
            </div>

            <div className="editorial-col">
              <h3>Connected to Nairobi &amp; Beyond</h3>
              <p>
                Accessibility is another key advantage. Nanyuki Airstrip provides convenient
                connections to Nairobi and beyond, while international travel is readily accessible
                through Nairobi’s major airports. Whether welcoming family from overseas or
                embarking on a new adventure, residents remain connected to the world while
                enjoying the tranquility of life beneath Mount Kenya.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-band">
        <div className="container">
          <h2 className="editorial-heading">A lifestyle, not simply accommodation</h2>
          <p className="prose-measure" style={{ marginTop: "16px" }}>
            Cedar Retreat Nanyuki – Retirement Living is more than a place to live. It is a place to
            belong, to thrive, and to enjoy one of life’s most rewarding chapters surrounded by
            comfort, security, friendship, and the natural beauty of Mount Kenya.
          </p>

          <div className="editorial-cols-3">
            <div className="editorial-col">
              <h3>Independence &amp; Privacy</h3>
              <p>
                Professionally managed community peace and security while preserving the privacy and
                dignity of your own residence.
              </p>
            </div>
            <div className="editorial-col">
              <h3>Healthcare Confidence</h3>
              <p>
                On-site daily nursing support, weekly doctor clinics, regular wellness assessments,
                and emergency response arrangements.
              </p>
            </div>
            <div className="editorial-col">
              <h3>Family Connection</h3>
              <p>
                Dedicated family guest accommodation, children’s play areas, and gathering spaces so
                loved ones visit comfortably.
              </p>
            </div>
          </div>
        </div>
      </section>

      <VisitFormSection />
    </SiteLayout>
  );
}
