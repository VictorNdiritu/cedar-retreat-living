import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2, HeartPulse, Home, Users, Waves } from "lucide-react";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { cedarPhotos } from "@/lib/cedar-content";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/living")({
  component: LivingOptionsPage,
  head: () =>
    cedarPageMeta(
      "Living Options & Wellness | Cedar Retreat Nanyuki",
      "Explore Single Ensuite Cottages, One-Bedroom Cottages, Signature Rondavel Cottages, family guest accommodation, heated swimming pool, and healthcare support at Cedar Retreat Nanyuki.",
      "/living",
    ),
});

function LivingOptionsPage() {
  const cottages = [
    {
      title: "Single Ensuite Cottages",
      description:
        "Thoughtfully designed private residences offering comfort, convenience, and security with personalized services and seamless garden access.",
      photo: cedarPhotos.bedroom,
    },
    {
      title: "One-Bedroom Cottages",
      description:
        "Spacious cottages featuring separate living and sleeping quarters, bright sitting areas, and modern comforts tailored for independent living.",
      photo: cedarPhotos.livingRoom,
    },
    {
      title: "Signature Rondavel Cottages",
      description:
        "Distinctive residences carefully crafted to blend into mature gardens and indigenous trees beneath Mount Kenya.",
      photo: cedarPhotos.veranda,
    },
    {
      title: "Dedicated Family Guest Accommodation",
      description:
        "Comfortable guest suites allowing children, grandchildren, relatives, and friends to stay within the community during their visit.",
      photo: cedarPhotos.sittingArea,
    },
    {
      title: "Accessible Bathrooms & Comforts",
      description:
        "Spacious bathrooms with walk-in showers and twin-sink vanities designed for effortless everyday living.",
      photo: cedarPhotos.bathroom,
    },
    {
      title: "Quiet Writing & Garden Corners",
      description:
        "Sunlit window nooks and shaded outdoor seating surrounded by indigenous trees and tranquil greenery.",
      photo: cedarPhotos.writingNook,
    },
  ];

  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <p className="section-kicker section-kicker-light">
            <span /> Living Options &amp; Wellness
          </p>
          <h1>Private cottages, wellness facilities, and family guest suites.</h1>
          <p className="page-hero-lead">
            Our thoughtfully designed residences provide comfort, convenience, and security while
            allowing residents to continue living independently—supported by comprehensive wellness
            and healthcare services.
          </p>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <div className="living-heading-row">
            <div>
              <p className="section-kicker">
                <span /> Wellness &amp; Healthcare Pillars
              </p>
              <h2 className="section-heading">Life at Cedar revolves around wellness.</h2>
            </div>
            <p className="body-copy living-intro">
              Residents maintain healthy, active lifestyles with confidence and peace of mind for
              both themselves and their families.
            </p>
          </div>

          <div className="two-col-cards">
            <article className="info-card">
              <span className="card-icon">
                <Waves aria-hidden="true" />
              </span>
              <h3>Heated Pool &amp; Wellness Centre</h3>
              <p>
                Access a heated swimming pool designed for relaxation, hydrotherapy, and low-impact
                exercise alongside our comprehensive wellness centre.
              </p>
              <ul className="check-list">
                <li>
                  <CheckCircle2 aria-hidden="true" /> Physiotherapy &amp; mobility support
                </li>
                <li>
                  <CheckCircle2 aria-hidden="true" /> Fitness programmes &amp; massage therapy
                </li>
                <li>
                  <CheckCircle2 aria-hidden="true" /> Health education &amp; preventative wellness
                </li>
              </ul>
            </article>

            <article className="info-card">
              <span className="card-icon">
                <HeartPulse aria-hidden="true" />
              </span>
              <h3>Healthcare Accessibility</h3>
              <p>
                Reassurance that quality medical support is always within reach while preserving the
                independence and lifestyle you value most.
              </p>
              <ul className="check-list">
                <li>
                  <CheckCircle2 aria-hidden="true" /> Daily nursing support &amp; regular wellness
                  assessments
                </li>
                <li>
                  <CheckCircle2 aria-hidden="true" /> Weekly doctor clinics on site
                </li>
                <li>
                  <CheckCircle2 aria-hidden="true" /> Emergency response &amp; Nanyuki hospital
                  proximity
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="living-section section-space">
        <div className="container">
          <div className="living-heading-row">
            <div>
              <p className="section-kicker">
                <span /> Residences &amp; Spaces
              </p>
              <h2 className="section-heading">Cottages designed to blend into nature.</h2>
            </div>
            <p className="body-copy living-intro">
              Choose from Single Ensuite Cottages, One-Bedroom Cottages, and Signature Rondavel
              Cottages—plus dedicated guest accommodation for visiting family.
            </p>
          </div>

          <div className="spaces-grid">
            {cottages.map((space) => (
              <article key={space.title} className="space-card">
                <img src={space.photo.src} alt={space.photo.alt} loading="lazy" />
                <div className="space-card-body">
                  <h3>{space.title}</h3>
                  <p>{space.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="section-action-row">
            <a className="text-link" href="/media">
              Watch video walkthroughs <ArrowRight aria-hidden="true" />
            </a>
            <a className="text-link" href="/resources">
              Read family &amp; healthcare FAQs <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="section-space">
        <div className="container welcome-grid">
          <div className="welcome-copy">
            <p className="section-kicker">
              <span /> Family-Friendly Community
            </p>
            <h2 className="section-heading">Built to strengthen family relationships.</h2>
            <p className="body-copy">
              Dedicated family guest accommodation allows children, grandchildren, relatives, and
              friends to visit comfortably and remain within the community during their stay—
              complete with children’s play areas, family gathering spaces, and outdoor recreation
              facilities.
            </p>
            <a className="text-link" href="/contact">
              Enquire about cottages &amp; visits <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <figure className="welcome-figure">
            <img src={cedarPhotos.gardenPatio.src} alt={cedarPhotos.gardenPatio.alt} loading="lazy" />
            <figcaption>
              <span className="figure-mark">
                <Users aria-hidden="true" />
              </span>
              <span>
                <strong>Multi-generational spaces</strong>
                <small>Guest suites, play areas &amp; outdoor gatherings</small>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <VisitFormSection
        heading="Tour our cottages and wellness centre."
        description="See the accommodation options, heated pool, and grounds in person. Reach us at info@cedarretreat.org or +254 185 424 632."
      />
    </SiteLayout>
  );
}
