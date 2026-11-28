import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  HeartHandshake,
  Home,
  MapPin,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { Button } from "@/components/ui/button";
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
  const previewPhotos = [cedarGallery[0], cedarGallery[4], cedarGallery[5]];

  return (
    <SiteLayout>
      <section className="hero-section" id="home" aria-labelledby="hero-title">
        <div className="hero-split">
          <div className="hero-content">
            <p className="hero-location">
              <MapPin aria-hidden="true" /> Nanyuki, Kenya — Beneath Mount Kenya
            </p>
            <p className="hero-tagline">Retire Well. Live Fully. Beneath Mount Kenya.</p>
            <h1 id="hero-title">
              Cedar Retreat <span>Nanyuki</span>
            </h1>
            <p className="hero-description">
              A private luxury retirement community thoughtfully designed for active adults seeking
              comfort, independence, wellness, and meaningful connections in one of Africa’s most
              beautiful destinations.
            </p>
            <div className="hero-actions">
              <Button asChild variant="accent" size="lg" className="hero-cta">
                <a href="/contact">
                  Plan a visit <ArrowRight aria-hidden="true" />
                </a>
              </Button>
              <a className="hero-secondary" href="/living">
                Explore cottages &amp; wellness <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="hero-media">
            <img
              className="hero-photo"
              src={cedarPhotos.hero.src}
              alt={cedarPhotos.hero.alt}
              fetchPriority="high"
            />
          </div>
        </div>
      </section>

      <section className="welcome-section section-space" id="welcome" aria-labelledby="welcome-title">
        <div className="container welcome-grid">
          <div className="welcome-copy">
            <p className="section-kicker">
              <span /> Cedar Retreat Nanyuki – Retirement Living
            </p>
            <h2 className="section-heading" id="welcome-title">
              This is not a retirement home. It is a place to thrive.
            </h2>
            <p className="body-copy">
              Set within the tranquil landscapes of Nanyuki and framed by the magnificent backdrop
              of Mount Kenya, Cedar Retreat offers a unique lifestyle where nature, hospitality,
              wellness, and community come together to create an enriching and fulfilling retirement
              experience.
            </p>
            <p className="body-copy">
              At Cedar Retreat, retirement is reimagined as a time of freedom, discovery, and
              personal fulfillment. Residents enjoy the peace and security of a professionally
              managed community while maintaining the privacy and dignity of their own residence,
              surrounded by mature gardens, indigenous trees, and open spaces.
            </p>
            <div className="inline-links">
              <a className="text-link" href="/about">
                Discover our lifestyle &amp; Nanyuki <ArrowRight aria-hidden="true" />
              </a>
              <a className="text-link" href="/resources">
                Wellness &amp; family guide <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
          <figure className="welcome-figure">
            <img src={cedarPhotos.veranda.src} alt={cedarPhotos.veranda.alt} loading="lazy" />
            <figcaption>
              <span className="figure-mark">
                <Sparkles aria-hidden="true" />
              </span>
              <span>
                <strong>Freedom, discovery &amp; nature</strong>
                <small>Mature gardens &amp; shaded verandas beneath Mount Kenya</small>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="living-section section-space" id="living" aria-labelledby="living-title">
        <div className="container">
          <div className="living-heading-row">
            <div>
              <p className="section-kicker">
                <span /> Designed for Living Well
              </p>
              <h2 className="section-heading" id="living-title">
                Residences, wellness, and family at the heart.
              </h2>
            </div>
            <p className="body-copy living-intro">
              What truly distinguishes Cedar Retreat is its commitment to creating a vibrant
              lifestyle rather than simply providing accommodation.
            </p>
          </div>
          <div className="living-rhythm">
            <article className="rhythm-item">
              <span className="rhythm-number">01</span>
              <Home aria-hidden="true" />
              <h3>Private Cottages</h3>
              <p>
                Single Ensuite Cottages, One-Bedroom Cottages, and Signature Rondavel Cottages
                blending seamlessly into the natural surroundings with modern comforts.
              </p>
            </article>
            <article className="rhythm-item">
              <span className="rhythm-number">02</span>
              <ShieldCheck aria-hidden="true" />
              <h3>Wellness &amp; Healthcare</h3>
              <p>
                Heated swimming pool, physiotherapy, fitness programmes, daily nursing support,
                weekly doctor clinics, and emergency response arrangements.
              </p>
            </article>
            <article className="rhythm-item">
              <span className="rhythm-number">03</span>
              <Users aria-hidden="true" />
              <h3>Family &amp; Adventure</h3>
              <p>
                Dedicated family guest accommodation, children’s play areas, and excursions to Ol
                Pejeta, Lewa, Ngare Ndare Forest, and Mount Kenya National Park.
              </p>
            </article>
          </div>
          <div className="section-action-row">
            <a className="text-link" href="/living">
              View all cottage options &amp; amenities <ArrowRight aria-hidden="true" />
            </a>
            <a className="text-link" href="/activities">
              Explore wellness &amp; excursions <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="values-section section-space" id="values" aria-labelledby="values-title">
        <div className="container values-layout">
          <div className="values-intro">
            <p className="section-kicker">
              <span /> A place to belong
            </p>
            <h2 className="section-heading" id="values-title">
              Comfort, security, friendship, and purpose.
            </h2>
            <p className="body-copy">
              Whether enjoying a quiet morning walk through the gardens, sharing stories with
              friends over lunch, spending time with visiting grandchildren, relaxing by the heated
              pool, or embarking on a wildlife excursion, every day offers the opportunity to live
              fully and age gracefully.
            </p>
          </div>
          <div className="values-list">
            <article className="value-row">
              <span className="value-icon">
                <HeartHandshake aria-hidden="true" />
              </span>
              <div>
                <h3>Cosmopolitan Nanyuki</h3>
                <p>
                  Close to banking, shopping centres, pharmacies, restaurants, and a welcoming
                  international community, with Nanyuki Airstrip connecting to Nairobi and beyond.
                </p>
              </div>
              <span className="value-index">01</span>
            </article>
            <article className="value-row">
              <span className="value-icon">
                <ShieldCheck aria-hidden="true" />
              </span>
              <div>
                <h3>Healthcare Peace of Mind</h3>
                <p>
                  On-site nursing support, regular wellness assessments, weekly doctor clinics, and
                  coordinated access to Nanyuki healthcare facilities.
                </p>
              </div>
              <span className="value-index">02</span>
            </article>
            <article className="value-row">
              <span className="value-icon">
                <Users aria-hidden="true" />
              </span>
              <div>
                <h3>Multi-Generational Family Life</h3>
                <p>
                  Dedicated guest accommodation, family gathering spaces, and children’s play areas
                  so visiting children and grandchildren feel right at home.
                </p>
              </div>
              <span className="value-index">03</span>
            </article>
          </div>
        </div>
      </section>

      <section className="living-section section-space" aria-labelledby="preview-title">
        <div className="container">
          <div className="living-heading-row">
            <div>
              <p className="section-kicker">
                <span /> Inside Cedar Retreat
              </p>
              <h2 className="section-heading" id="preview-title">
                See our rooms, verandas, and gardens.
              </h2>
            </div>
            <p className="body-copy living-intro">
              Explore our photo gallery and video walkthroughs of Cedar Retreat Nanyuki.
            </p>
          </div>
          <div className="media-preview-grid">
            {previewPhotos.map((item) => (
              <figure key={item.title} className="gallery-card">
                <img src={item.src} alt={item.alt} loading="lazy" />
                <figcaption>{item.title}</figcaption>
              </figure>
            ))}
          </div>
          <div className="section-action-row">
            <a className="text-link" href="/media">
              View all photos &amp; videos <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <VisitFormSection />
    </SiteLayout>
  );
}
