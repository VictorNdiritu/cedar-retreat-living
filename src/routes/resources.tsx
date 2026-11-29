import { createFileRoute } from "@tanstack/react-router";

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
  return (
    <SiteLayout>
      <section className="page-header-band">
        <div className="container">
          <h1>Resources &amp; Family Guide</h1>
          <p className="page-header-lead">
            Practical information for adults considering Cedar Retreat Nanyuki and for adult
            children coordinating a visit or relocation from Nairobi or abroad.
          </p>
        </div>
      </section>

      <section className="section-band" id="guide">
        <div className="container">
          <h2 className="editorial-heading">Planning a Visit or Relocation</h2>
          <p className="prose-measure" style={{ marginTop: "14px" }}>
            Whether you are exploring retirement living for yourself or on behalf of a parent, our
            team guides every step without pressure.
          </p>

          <div className="editorial-cols-2">
            <div>
              <ul className="ruled-list">
                <li className="ruled-list-item">
                  <h3>1. Connect with our team</h3>
                  <p>
                    Email <a className="quiet-link" style={{ minHeight: "auto" }} href={`mailto:${cedarContact.email}`}>{cedarContact.email}</a>,
                    call <a className="quiet-link" style={{ minHeight: "auto" }} href={`tel:${cedarContact.phoneLink}`}>{cedarContact.phoneNumber}</a>,
                    or send a WhatsApp enquiry to discuss your questions.
                  </p>
                </li>
                <li className="ruled-list-item">
                  <h3>2. Travel via Nanyuki Airstrip or road</h3>
                  <p>
                    Nanyuki Airstrip provides convenient connections to Nairobi and beyond, while
                    international travel is readily accessible through Nairobi’s major airports.
                  </p>
                </li>
              </ul>
            </div>

            <div>
              <ul className="ruled-list">
                <li className="ruled-list-item">
                  <h3>3. Tour cottages &amp; wellness facilities</h3>
                  <p>
                    View Single Ensuite Cottages, One-Bedroom Cottages, and Signature Rondavel
                    Cottages, along with the heated swimming pool and wellness centre.
                  </p>
                </li>
                <li className="ruled-list-item">
                  <h3>4. Family guest stays &amp; settling in</h3>
                  <p>
                    Dedicated family guest accommodation, children’s play areas, and gathering spaces
                    ensure loved ones can visit comfortably whenever they travel.
                  </p>
                </li>
              </ul>
            </div>
          </div>

          <div className="photo-placeholder-note" style={{ marginTop: "36px" }}>
            <strong>Brochure &amp; Downloads:</strong> Printed information packs, floor plans, and
            fee schedules are shared directly upon enquiry. Request a copy at{" "}
            <a className="quiet-link" style={{ minHeight: "auto" }} href={`mailto:${cedarContact.email}`}>
              {cedarContact.email}
            </a>{" "}
            or via{" "}
            <a className="quiet-link" style={{ minHeight: "auto" }} href="/contact">
              our Contact page
            </a>
            .
          </div>
        </div>
      </section>

      <section className="section-band section-band-muted" id="faqs">
        <div className="container faq-layout">
          <div>
            <h2 className="editorial-heading">Frequently Asked Questions</h2>
            <p className="prose-measure" style={{ marginTop: "16px" }}>
              Answers to common questions about accommodation, healthcare, family visits, and life
              in Nanyuki.
            </p>
            <p style={{ marginTop: "20px" }}>
              <a className="quiet-link" href={`tel:${cedarContact.phoneLink}`}>
                Call {cedarContact.phoneNumber}
              </a>
            </p>
            <p style={{ marginTop: "6px" }}>
              <a className="quiet-link" href={`mailto:${cedarContact.email}`}>
                Email {cedarContact.email}
              </a>
            </p>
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

      <section className="section-band" id="privacy">
        <div className="container prose-measure">
          <h2 className="editorial-heading">Privacy &amp; Enquiry Standards</h2>
          <p>
            Cedar Retreat Nanyuki respects the privacy and dignity of every resident and family.
            When you submit a visit enquiry, your details are used solely to arrange your visit and
            answer your questions—please omit private health details from initial online messages.
          </p>
        </div>
      </section>

      <VisitFormSection />
    </SiteLayout>
  );
}
