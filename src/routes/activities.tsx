import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Compass, Dumbbell, Leaf, Mountain, Sparkles, Users } from "lucide-react";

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
  const lifestyle = [
    {
      icon: Dumbbell,
      title: "Heated Pool & Fitness Programmes",
      description:
        "Enjoy the heated swimming pool for relaxation, hydrotherapy, and low-impact exercise, alongside physiotherapy, mobility support, and massage therapy.",
    },
    {
      icon: Users,
      title: "Social Clubs & Community Events",
      description:
        "Vibrant community events, social clubs, cultural activities, educational talks, and resident-led interests weave friendship and purpose into everyday life.",
    },
    {
      icon: Leaf,
      title: "Garden Walks & Quiet Reflection",
      description:
        "Take morning walks through mature gardens and indigenous trees, share stories with friends over lunch, or relax in sunlit reading corners.",
    },
    {
      icon: Sparkles,
      title: "Multi-Generational Family Recreation",
      description:
        "Children’s play areas, family gathering spaces, and outdoor recreation facilities create cherished memories when children and grandchildren visit.",
    },
    {
      icon: Compass,
      title: "Golf, Equestrian & Nature Trails",
      description:
        "Beyond the community lies easy access to golf courses, social clubs, scenic nature trails, and equestrian facilities in Nanyuki.",
    },
    {
      icon: Mountain,
      title: "Wildlife & Conservation Excursions",
      description:
        "Embark on unforgettable excursions to Ol Pejeta Conservancy, Lewa Wildlife Conservancy, Solio Ranch, Ngare Ndare Forest, Mount Kenya National Park, and Samburu National Reserve.",
    },
  ];

  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <p className="section-kicker section-kicker-light">
            <span /> Activities &amp; Lifestyle
          </p>
          <h1>Every day offers new opportunities to connect, explore, and live fully.</h1>
          <p className="page-hero-lead">
            From morning walks and heated pool hydrotherapy to wildlife excursions across Laikipia
            and Mount Kenya, life at Cedar Retreat is rich with choice and discovery.
          </p>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <div className="living-heading-row">
            <div>
              <p className="section-kicker">
                <span /> Everyday Engagement
              </p>
              <h2 className="section-heading">Wellness, friendship, and adventure.</h2>
            </div>
            <p className="body-copy living-intro">
              Residents become part of an active, welcoming community where personal interests and
              outdoor discovery thrive.
            </p>
          </div>

          <div className="activities-grid">
            {lifestyle.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="info-card">
                  <span className="card-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="living-section section-space">
        <div className="container welcome-grid">
          <div className="welcome-copy">
            <p className="section-kicker">
              <span /> An Extraordinary Destination
            </p>
            <h2 className="section-heading">East Africa’s finest conservancies at your doorstep.</h2>
            <p className="body-copy">
              Whether spending a quiet afternoon with visiting grandchildren or joining fellow
              residents on an excursion to Ol Pejeta, Lewa, Solio Ranch, Ngare Ndare Forest, Mount
              Kenya National Park, or Samburu National Reserve, every day invites lifelong learning
              and joy.
            </p>
            <a className="text-link" href="/contact">
              Plan a visit to Cedar Retreat <ArrowRight aria-hidden="true" />
            </a>
          </div>
          <figure className="welcome-figure">
            <img src={cedarPhotos.hero.src} alt={cedarPhotos.hero.alt} loading="lazy" />
            <figcaption>
              <span className="figure-mark">
                <Users aria-hidden="true" />
              </span>
              <span>
                <strong>A place to belong &amp; thrive</strong>
                <small>Surrounded by comfort, friendship, and Mount Kenya</small>
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <VisitFormSection
        heading="Experience the Cedar Retreat lifestyle."
        description="Walk the gardens, see our wellness facilities, and meet our community in Nanyuki."
      />
    </SiteLayout>
  );
}
