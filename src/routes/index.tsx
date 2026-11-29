import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { cedarGallery, cedarPhotos } from "@/lib/cedar-content";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/")({
  component: HomePage,
  head: () =>
    cedarPageMeta(
      "Cedar Retreat Nanyuki – Retirement Living | Retire Well. Live Fully.",
      "Welcome to Cedar Retreat Nanyuki, a private luxury retirement community beneath Mount Kenya designed for active adults seeking comfort, independence, wellness, and meaningful connections.",
      "/",
    ),
});

function HomePage() {
  const galleryStrip = [cedarGallery[0], cedarGallery[3], cedarGallery[4], cedarGallery[5]];

  return (
    <SiteLayout>
      {/* 1. Full-bleed hero photograph with overlapping editorial panel */}
      <section className="hero-editorial" aria-labelledby="hero-title">
        <div className="hero-image-wrap">
          <img
            className="cedar-fade-in"
            src={cedarPhotos.hero.src}
            alt={cedarPhotos.hero.alt}
            fetchPriority="high"
          />
        </div>
        <div className="container hero-panel-wrap">
          <div className="hero-panel">
            <h1 id="hero-title">Cedar Retreat Nanyuki</h1>
            <p className="hero-tagline-lead">Retire Well. Live Fully. Beneath Mount Kenya.</p>
            <p className="hero-panel-copy">
              Welcome to Cedar Retreat Nanyuki, a private luxury retirement community thoughtfully
              designed for active adults seeking comfort, independence, wellness, and meaningful
              connections in one of Africa’s most beautiful destinations.
            </p>
            <div className="hero-panel-actions">
              <a className="btn-primary" href="/contact">
                Plan a visit
              </a>
              <a className="quiet-link" href="/living">
                Explore living options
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
              This is not a retirement home. It is a place to thrive.
            </h2>
            <p>
              Set within the tranquil landscapes of Nanyuki and framed by the magnificent backdrop
              of Mount Kenya, Cedar Retreat offers a unique lifestyle where nature, hospitality,
              wellness, and community come together to create an enriching and fulfilling retirement
              experience.
            </p>
            <p>
              Residents enjoy the peace and security of a professionally managed community while
              maintaining the privacy and dignity of their own residence, surrounded by mature
              gardens, indigenous trees, and beautiful open spaces.
            </p>
            <p style={{ marginTop: "24px" }}>
              <a className="quiet-link" href="/about">
                Read about life in Nanyuki
              </a>
            </p>
          </div>
          <div className="split-media">
            <figure>
              <img
                src={cedarPhotos.veranda.src}
                alt={cedarPhotos.veranda.alt}
                loading="lazy"
              />
              <figcaption>Shaded veranda beside the mature gardens at Cedar Retreat Nanyuki</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 3. Editorial pull-quote band */}
      <section className="section-band section-band-forest" aria-label="Cedar Retreat philosophy">
        <div className="container pull-quote-wrap">
          <blockquote>
            “At Cedar Retreat, retirement is reimagined as a time of freedom, discovery, and
            personal fulfillment—where independence is celebrated, wellbeing is nurtured, and every
            day offers new opportunities to connect, explore, and enjoy life.”
          </blockquote>
          <cite>Cedar Retreat Nanyuki – Retirement Living</cite>
        </div>
      </section>

      {/* 4. Living options preview: simple ruled list + photograph */}
      <section className="section-band" aria-labelledby="residences-title">
        <div className="container split-grid split-grid-reverse">
          <div>
            <h2 className="editorial-heading" id="residences-title">
              Residences designed for independent living
            </h2>
            <p className="prose-measure" style={{ marginTop: "16px" }}>
              Each residence blends seamlessly into the natural surroundings while providing modern
              comforts, security, and personalized services.
            </p>

            <ul className="ruled-list">
              <li className="ruled-list-item">
                <h3>Single Ensuite Cottages</h3>
                <p>Private, comfortable cottages with ensuite facilities and garden access.</p>
              </li>
              <li className="ruled-list-item">
                <h3>One-Bedroom Cottages</h3>
                <p>Spacious living and sleeping quarters designed for unhurried daily life.</p>
              </li>
              <li className="ruled-list-item">
                <h3>Signature Rondavel Cottages</h3>
                <p>Distinctive residences nestled among indigenous trees beneath Mount Kenya.</p>
              </li>
              <li className="ruled-list-item">
                <h3>Dedicated Family Guest Accommodation</h3>
                <p>
                  Private guest suites so children, grandchildren, and friends can stay within the
                  community.
                </p>
              </li>
            </ul>

            <p style={{ marginTop: "24px" }}>
              <a className="quiet-link" href="/living">
                View cottage details &amp; specifications
              </a>
            </p>
          </div>

          <div className="split-media">
            <figure>
              <img
                src={cedarPhotos.livingRoom.src}
                alt={cedarPhotos.livingRoom.alt}
                loading="lazy"
              />
              <figcaption>Bright interior living space at Cedar Retreat Nanyuki</figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 5. Wellness, Healthcare & Family Life (merged once, alternating layout) */}
      <section className="section-band section-band-muted" aria-labelledby="wellness-family-title">
        <div className="container">
          <div className="prose-measure">
            <h2 className="editorial-heading" id="wellness-family-title">
              Wellness, healthcare, and family at the heart
            </h2>
          </div>

          <div className="editorial-cols-2">
            <div className="editorial-col">
              <h3>Wellness &amp; Healthcare Accessibility</h3>
              <p>
                Life at Cedar Retreat revolves around wellness. Residents enjoy a heated swimming
                pool for relaxation, hydrotherapy, and low-impact exercise, alongside a
                comprehensive wellness centre providing physiotherapy, fitness programmes, mobility
                support, massage therapy, health education, and preventative wellness. Regular
                wellness assessments, daily nursing support, weekly doctor clinics, and strategic
                emergency response partnerships keep quality healthcare always within reach.
              </p>
              <p style={{ marginTop: "16px" }}>
                <a className="quiet-link" href="/resources">
                  Healthcare &amp; family guide
                </a>
              </p>
            </div>

            <div className="editorial-col">
              <h3>Family Life &amp; Laikipia Excursions</h3>
              <p>
                Retirement should strengthen family relationships rather than create distance.
                Dedicated family guest accommodation, children’s play areas, family gathering
                spaces, and outdoor recreation facilities welcome multi-generational visits. Beyond
                the community, residents enjoy golf courses, social clubs, nature trails, equestrian
                facilities, and excursions to Ol Pejeta, Lewa, Solio Ranch, Ngare Ndare Forest,
                Mount Kenya National Park, and Samburu National Reserve.
              </p>
              <p style={{ marginTop: "16px" }}>
                <a className="quiet-link" href="/activities">
                  Explore activities &amp; excursions
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Gallery strip */}
      <section className="section-band" aria-labelledby="gallery-strip-title">
        <div className="container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "baseline", gap: "16px" }}>
            <h2 className="editorial-heading" id="gallery-strip-title">
              Inside Cedar Retreat
            </h2>
            <a className="quiet-link" href="/media">
              View all photos &amp; videos
            </a>
          </div>

          <div className="gallery-strip">
            {galleryStrip.map((photo) => (
              <figure key={photo.title} className="photo-tile">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
                <figcaption>{photo.title}</figcaption>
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
