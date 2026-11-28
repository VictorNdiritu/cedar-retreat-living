import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Globe2, HeartHandshake, Leaf, Plane, ShieldCheck, Users } from "lucide-react";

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
      <section className="page-hero">
        <div className="container">
          <p className="section-kicker section-kicker-light">
            <span /> About Cedar Retreat Nanyuki
          </p>
          <h1>Retire Well. Live Fully. Beneath Mount Kenya.</h1>
          <p className="page-hero-lead">
            A private luxury retirement community thoughtfully designed for active adults seeking
            comfort, independence, wellness, and meaningful connections in one of Africa’s most
            beautiful destinations.
          </p>
        </div>
      </section>

      <section className="section-space">
        <div className="container welcome-grid">
          <div className="welcome-copy">
            <p className="section-kicker">
              <span /> Our Philosophy
            </p>
            <h2 className="section-heading">This is not a retirement home.</h2>
            <p className="body-copy">
              It is a place where independence is celebrated, wellbeing is nurtured, and every day
              offers new opportunities to connect, explore, and enjoy life.
            </p>
            <p className="body-copy">
              At Cedar Retreat, retirement is reimagined as a time of freedom, discovery, and
              personal fulfillment. Residents enjoy the peace and security of a professionally
              managed community while maintaining the privacy and dignity of their own residence—
              surrounded by mature gardens, indigenous trees, and beautiful open spaces.
            </p>
            <a className="text-link" href="/living">
              Explore our cottages &amp; wellness centre <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <figure className="welcome-figure">
            <img src={cedarPhotos.gardenPatio.src} alt={cedarPhotos.gardenPatio.alt} loading="lazy" />
            <figcaption>
              <span className="figure-mark">
                <Leaf aria-hidden="true" />
              </span>
              <span>
                <strong>Mature gardens &amp; open spaces</strong>
                <small>Framed by the backdrop of Mount Kenya</small>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="living-section section-space">
        <div className="container">
          <div className="living-heading-row">
            <div>
              <p className="section-kicker">
                <span /> Location &amp; Connectivity
              </p>
              <h2 className="section-heading">Cosmopolitan Nanyuki &amp; effortless access.</h2>
            </div>
            <p className="body-copy living-intro">
              Enjoy the tranquility of life beneath Mount Kenya while staying connected to everyday
              conveniences, an international community, and air travel.
            </p>
          </div>

          <div className="two-col-cards">
            <article className="info-card">
              <span className="card-icon">
                <Globe2 aria-hidden="true" />
              </span>
              <h3>Vibrant Nanyuki Town</h3>
              <p>
                Cedar Retreat benefits from its location within Nanyuki, one of Kenya’s most
                attractive and cosmopolitan towns. Residents enjoy access to banking services,
                shopping centres, pharmacies, restaurants, healthcare facilities, and professional
                services—all within a short distance—alongside a welcoming international population
                of expatriates, conservation professionals, business leaders, entrepreneurs, and
                retirees.
              </p>
            </article>

            <article className="info-card">
              <span className="card-icon">
                <Plane aria-hidden="true" />
              </span>
              <h3>Connected to Nairobi &amp; the World</h3>
              <p>
                Accessibility is a key advantage. Nanyuki Airstrip provides convenient connections
                to Nairobi and beyond, while international travel is readily accessible through
                Nairobi’s major airports. Whether welcoming family from overseas or embarking on a
                new adventure, residents remain effortlessly connected.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="values-section section-space">
        <div className="container values-layout">
          <div className="values-intro">
            <p className="section-kicker">
              <span /> What distinguishes Cedar Retreat
            </p>
            <h2 className="section-heading">A lifestyle, not simply accommodation.</h2>
            <p className="body-copy">
              Cedar Retreat Nanyuki – Retirement Living is more than a place to live. It is a place
              to belong, to thrive, and to enjoy one of life’s most rewarding chapters.
            </p>
          </div>
          <div className="values-list">
            <article className="value-row">
              <span className="value-icon">
                <HeartHandshake aria-hidden="true" />
              </span>
              <div>
                <h3>Independence &amp; Privacy</h3>
                <p>
                  Professionally managed community peace and security while preserving the privacy
                  and dignity of your own cottage.
                </p>
              </div>
              <span className="value-index">01</span>
            </article>
            <article className="value-row">
              <span className="value-icon">
                <ShieldCheck aria-hidden="true" />
              </span>
              <div>
                <h3>Comprehensive Wellness &amp; Care</h3>
                <p>
                  Heated pool, wellness centre, daily nursing support, weekly doctor clinics, and
                  emergency response partnerships.
                </p>
              </div>
              <span className="value-index">02</span>
            </article>
            <article className="value-row">
              <span className="value-icon">
                <Users aria-hidden="true" />
              </span>
              <div>
                <h3>Family at the Heart</h3>
                <p>
                  Dedicated family guest accommodation, children’s play areas, and outdoor
                  recreation for multi-generational memories.
                </p>
              </div>
              <span className="value-index">03</span>
            </article>
          </div>
        </div>
      </section>

      <VisitFormSection
        heading="Experience Cedar Retreat Nanyuki in person."
        description="Contact us at info@cedarretreat.org or +254 702 868 888 to arrange a private visit."
      />
    </SiteLayout>
  );
}
