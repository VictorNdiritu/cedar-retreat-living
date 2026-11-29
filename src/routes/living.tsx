import { createFileRoute } from "@tanstack/react-router";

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
  const cottageTypes = [
    {
      title: "Single Ensuite Cottages",
      description:
        "Thoughtfully designed private residences offering comfort, convenience, and security while allowing residents to continue living independently.",
      photo: cedarPhotos.bedroom,
      specs: [
        "Private bedroom with ensuite bathroom and walk-in shower",
        "Seamless integration with mature gardens and walking paths",
        "Modern comforts and personalized community services",
        "Daily nursing support and emergency response access",
      ],
    },
    {
      title: "One-Bedroom Cottages",
      description:
        "Spacious independent residences with distinct living and sleeping areas, suited to individuals or couples seeking extra room for hosting and daily hobbies.",
      photo: cedarPhotos.livingRoom,
      specs: [
        "Separate living area and private bedroom with ensuite bathroom",
        "Bright sitting spaces and writing corners beside natural light",
        "Space for personal furniture and cherished belongings",
        "Full access to the heated pool, wellness centre, and dining",
      ],
    },
    {
      title: "Signature Rondavel Cottages",
      description:
        "Distinctive circular cottages crafted to blend seamlessly into Cedar Retreat’s indigenous trees and tranquil highland landscapes beneath Mount Kenya.",
      photo: cedarPhotos.veranda,
      specs: [
        "Unique architectural character framed by mature gardens",
        "Shaded veranda space for morning tea and outdoor relaxation",
        "Modern interior finishes paired with accessible bathroom design",
        "Professionally managed security and grounds maintenance",
      ],
    },
    {
      title: "Dedicated Family Guest Accommodation",
      description:
        "Family remains at the heart of life at Cedar Retreat. Dedicated guest suites allow children, grandchildren, relatives, and friends to stay comfortably within the community.",
      photo: cedarPhotos.sittingArea,
      specs: [
        "Private guest rooms within the Cedar Retreat grounds",
        "Access to children’s play areas and family gathering spaces",
        "Outdoor recreation facilities for multi-generational visits",
        "Convenient proximity to Nanyuki Airstrip for visiting relatives",
      ],
    },
  ];

  return (
    <SiteLayout>
      <section className="page-header-band">
        <div className="container">
          <h1>Living Options &amp; Residences</h1>
          <p className="page-header-lead">
            Our thoughtfully designed residences provide comfort, convenience, and security while
            allowing residents to continue living independently—surrounded by mature gardens and
            indigenous trees.
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="container">
          <div className="cottage-rows">
            {cottageTypes.map((cottage, index) => (
              <article
                key={cottage.title}
                className={index % 2 === 1 ? "cottage-row cottage-row-reverse" : "cottage-row"}
              >
                <div className="cottage-photo">
                  <img src={cottage.photo.src} alt={cottage.photo.alt} loading="lazy" />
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
            ))}
          </div>

          <p className="photo-placeholder-note">
            Photography note: Additional exterior views of the Signature Rondavel Cottages and
            heated swimming pool will be added once the next on-site photography session is
            complete.{" "}
            <a className="quiet-link" href="/media" style={{ minHeight: "auto" }}>
              View current photos and videos
            </a>
          </p>
        </div>
      </section>

      <section className="section-band section-band-muted">
        <div className="container">
          <h2 className="editorial-heading">Wellness Centre &amp; Healthcare Accessibility</h2>
          <p className="prose-measure" style={{ marginTop: "16px" }}>
            Life at Cedar Retreat revolves around wellness, with medical support structured to
            preserve independence while giving residents and families complete peace of mind.
          </p>

          <div className="editorial-cols-2">
            <div>
              <ul className="ruled-list">
                <li className="ruled-list-item">
                  <h3>Heated Swimming Pool</h3>
                  <p>Designed for relaxation, hydrotherapy, and low-impact exercise.</p>
                </li>
                <li className="ruled-list-item">
                  <h3>Comprehensive Wellness Centre</h3>
                  <p>
                    Physiotherapy, fitness programmes, mobility support, massage therapy, health
                    education, and preventative wellness services.
                  </p>
                </li>
              </ul>
            </div>
            <div>
              <ul className="ruled-list">
                <li className="ruled-list-item">
                  <h3>Daily Nursing &amp; Weekly Doctor Clinics</h3>
                  <p>
                    Regular wellness assessments, daily nursing support, and weekly doctor clinics
                    to help residents maintain active lifestyles with confidence.
                  </p>
                </li>
                <li className="ruled-list-item">
                  <h3>Hospital &amp; Emergency Partnerships</h3>
                  <p>
                    Coordinated access to medical professionals, proximity to Nanyuki healthcare
                    facilities, and strategic emergency response arrangements.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <VisitFormSection
        heading="Tour our cottages and wellness facilities"
        description="Arrange a personal visit to see the cottages, walk the gardens, and speak with our team."
      />
    </SiteLayout>
  );
}
