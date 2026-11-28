import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import { cedarContact } from "@/lib/cedar-content";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    cedarPageMeta(
      "Contact & Plan a Visit | Cedar Retreat Nanyuki – Retirement Living",
      "Contact Cedar Retreat Nanyuki at info@cedarretreat.org or +254 702 868 888 to enquire about cottages, wellness services, or to arrange a visit.",
      "/contact",
    ),
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <p className="section-kicker section-kicker-light">
            <span /> Contact Us
          </p>
          <h1>We’d love to welcome you beneath Mount Kenya.</h1>
          <p className="page-hero-lead">
            Whether you are planning your own next chapter or exploring Cedar Retreat Nanyuki for a
            loved one, reach out by email, phone, or WhatsApp to start a conversation.
          </p>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <div className="activities-grid">
            <article className="info-card">
              <span className="card-icon">
                <Mail aria-hidden="true" />
              </span>
              <h3>Email Us</h3>
              <p>Send enquiries about cottages, wellness, family stays, or relocating to Nanyuki.</p>
              <a className="text-link" href={`mailto:${cedarContact.email}`}>
                {cedarContact.email} <ArrowRight aria-hidden="true" />
              </a>
            </article>

            <article className="info-card">
              <span className="card-icon">
                <Phone aria-hidden="true" />
              </span>
              <h3>Call or WhatsApp</h3>
              <p>Speak directly with our team or message us from Nairobi or abroad.</p>
              <a className="text-link" href={`tel:${cedarContact.phoneLink}`}>
                {cedarContact.phoneNumber} <ArrowRight aria-hidden="true" />
              </a>
              <div style={{ marginTop: "10px" }}>
                <a
                  className="text-link"
                  style={{ marginTop: 0 }}
                  href={`https://wa.me/${cedarContact.whatsappLink}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle aria-hidden="true" /> Open WhatsApp <ArrowRight aria-hidden="true" />
                </a>
              </div>
            </article>

            <article className="info-card">
              <span className="card-icon">
                <MapPin aria-hidden="true" />
              </span>
              <h3>Location &amp; Travel</h3>
              <p>{cedarContact.location}</p>
              <p className="contact-sub">
                Conveniently connected via Nanyuki Airstrip to Nairobi’s domestic and international
                airports.
              </p>
              <a className="text-link" href="/resources">
                Read our family &amp; travel guide <ArrowRight aria-hidden="true" />
              </a>
            </article>
          </div>
        </div>
      </section>

      <VisitFormSection />
    </SiteLayout>
  );
}
