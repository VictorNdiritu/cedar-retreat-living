import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { cedarPhotos } from "@/lib/cedar-content";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/activities")({
  component: ActivitiesPage,
  head: () =>
    cedarPageMeta(
      "Activities, Wellness & Excursions | Cedar Retreat Nanyuki",
      "Explore fitness programmes, hydrotherapy, social clubs, multi-generational family facilities, and wildlife excursions around Nanyuki and Mount Kenya.",
      "/activities",
    ),
});

function ActivitiesPage() {
  return (
    <SiteLayout>
      <section className="page-header-band">
        <div className="container">
          <h1>Activities, Wellness &amp; Discovery</h1>
          <p className="page-header-lead">
            What truly distinguishes Cedar Retreat is its commitment to creating a lifestyle rather
            than simply providing accommodation—where wellness, friendship, security, and purpose
            are woven into everyday life.
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="container split-grid">
          <div className="prose-measure">
            <h2 className="editorial-heading">Wellness, Community &amp; Everyday Life</h2>
            <p>
              Whether enjoying a quiet morning walk through the gardens, sharing stories with
              friends over lunch, relaxing by the heated pool, or participating in resident-led
              interests, every day offers the opportunity to live fully and age gracefully.
            </p>
            <ul className="ruled-list">
              <li className="ruled-list-item">
                <h3>Heated Pool &amp; Wellness Programmes</h3>
                <p>
                  Hydrotherapy, low-impact exercise, physiotherapy, fitness programmes, mobility
                  support, and massage therapy.
                </p>
              </li>
              <li className="ruled-list-item">
                <h3>Social Clubs &amp; Cultural Events</h3>
                <p>
                  Community events, social clubs, cultural activities, educational talks, and
                  resident-led interest groups.
                </p>
              </li>
              <li className="ruled-list-item">
                <h3>Multi-Generational Family Spaces</h3>
                <p>
                  Children’s play areas, family gathering spaces, and outdoor recreation facilities
                  for visiting children and grandchildren.
                </p>
              </li>
            </ul>
          </div>
          <div className="split-media">
            <figure>
              <img
                src={cedarPhotos.writingNook.src}
                alt={cedarPhotos.writingNook.alt}
                loading="lazy"
              />
              <figcaption>Quiet sunlit corner for reading, writing, and personal hobbies</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section-band section-band-muted">
        <div className="container split-grid split-grid-reverse">
          <div className="prose-measure">
            <h2 className="editorial-heading">Wildlife Excursions &amp; Outdoor Recreation</h2>
            <p>
              Beyond the community itself lies an extraordinary lifestyle destination. Residents
              enjoy easy access to golf courses, social clubs, nature trails, equestrian facilities,
              and some of East Africa’s most spectacular wildlife and conservation areas.
            </p>
            <ul className="ruled-list">
              <li className="ruled-list-item">
                <h3>Conservancies &amp; National Parks</h3>
                <p>
                  Excursions to Ol Pejeta Conservancy, Lewa Wildlife Conservancy, Solio Ranch, Ngare
                  Ndare Forest, Mount Kenya National Park, and Samburu National Reserve.
                </p>
              </li>
              <li className="ruled-list-item">
                <h3>Local Clubs &amp; Trails</h3>
                <p>
                  Easy access to Nanyuki golf courses, social clubs, scenic nature trails, and
                  equestrian facilities.
                </p>
              </li>
            </ul>
            <p className="photo-placeholder-note">
              Photography note: Additional on-site activity and excursion photography can be added
              here when available.
            </p>
          </div>

          <div className="split-media">
            <figure>
              <img src={cedarPhotos.hero.src} alt={cedarPhotos.hero.alt} loading="lazy" />
              <figcaption>Sharing conversation and relaxed afternoons outdoors</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <VisitFormSection />
    </SiteLayout>
  );
}
