import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CalendarCheck, Compass, Mail, Phone } from "lucide-react";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitFormSection } from "@/components/VisitFormSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cedarContact, cedarFaqs } from "@/lib/cedar-content";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/resources")({
  component: ResourcesPage,
  head: () =>
    cedarPageMeta(
      "Resources & Family Guide | Cedar Retreat Nanyuki",
      "Information on wellness, daily nursing, weekly doctor clinics, Nanyuki Airstrip travel, family guest accommodation, and FAQs for Cedar Retreat Nanyuki.",
      "/resources",
    ),
});

function ResourcesPage() {
  const steps = [
    {
      step: "01",
      title: "Connect with our team",
      description:
        "Email info@cedarretreat.org, call +254 702 868 888, or message us on WhatsApp to discuss your lifestyle goals or family needs.",
    },
    {
      step: "02",
      title: "Visit Nanyuki & tour the cottages",
      description:
        "Fly via Nanyuki Airstrip or drive up from Nairobi to walk the mature gardens, view our cottages, and see the heated pool and wellness centre.",
    },
    {
      step: "03",
      title: "Choose your ideal residence",
      description:
        "Select from Single Ensuite Cottages, One-Bedroom Cottages, or Signature Rondavel Cottages, and review personalized wellness and nursing support.",
    },
    {
      step: "04",
      title: "Move in & welcome family",
      description:
        "Settle into a vibrant international community beneath Mount Kenya—knowing dedicated guest suites are ready whenever family visits.",
    },
  ];

  return (
    <SiteLayout>
      <section className="page-hero">
        <div className="container">
          <p className="section-kicker section-kicker-light">
            <span /> Resources &amp; Family Guide
          </p>
          <h1>Everything residents and families need to plan with confidence.</h1>
          <p className="page-hero-lead">
            From healthcare support and Nanyuki Airstrip connections to cottage options and family
            guest stays, find clear answers below.
          </p>
        </div>
      </section>

      <section className="section-space">
        <div className="container">
          <div className="living-heading-row">
            <div>
              <p className="section-kicker">
                <span /> Getting Started
              </p>
              <h2 className="section-heading">How to join the Cedar Retreat community.</h2>
            </div>
            <p className="body-copy living-intro">
              Whether you are relocating from within Kenya or retiring from overseas, our team makes
              every step seamless.
            </p>
          </div>

          <div className="steps-grid">
            {steps.map((item) => (
              <article key={item.step} className="info-card">
                <span className="rhythm-number">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="living-section section-space" id="faqs">
        <div className="container faq-layout">
          <div>
            <p className="section-kicker">
              <span /> Frequently asked questions
            </p>
            <h2 className="section-heading">Questions residents and families ask us.</h2>
            <p className="body-copy" style={{ marginTop: "18px" }}>
              Need more details on cottages, healthcare partnerships, or visiting Nanyuki? Reach out
              directly by email, phone, or WhatsApp.
            </p>
            <div className="resource-quick-links">
              <a className="text-link" href={`mailto:${cedarContact.email}`}>
                <Mail aria-hidden="true" /> {cedarContact.email}
              </a>
              <a className="text-link" href={`tel:${cedarContact.phoneLink}`}>
                <Phone aria-hidden="true" /> Call {cedarContact.phoneNumber}
              </a>
              <a className="text-link" href="/living">
                <Compass aria-hidden="true" /> View cottages &amp; wellness <ArrowRight aria-hidden="true" />
              </a>
              <a className="text-link" href="/contact">
                <CalendarCheck aria-hidden="true" /> Arrange a visit <ArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="faq-box">
            <Accordion type="single" collapsible defaultValue="item-0">
              {cedarFaqs.map((faq, index) => (
                <AccordionItem key={faq.question} value={`item-${index}`}>
                  <AccordionTrigger className="faq-trigger">{faq.question}</AccordionTrigger>
                  <AccordionContent className="faq-content">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      <VisitFormSection
        heading="Have a specific question for our team?"
        description="Email info@cedarretreat.org, call +254 702 868 888, or send a WhatsApp enquiry below."
      />
    </SiteLayout>
  );
}
