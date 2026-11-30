import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/SiteLayout";
import { VisitRequestForm } from "@/components/VisitFormSection";
import { cedarContact } from "@/lib/cedar-content";
import { cedarPageMeta } from "@/lib/cedar-page-meta";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    cedarPageMeta(
      "Contact & Plan a Visit | Cedar Retreat Nanyuki – Retirement Living",
      "Contact Cedar Retreat Nanyuki at info@cedarretreat.org or +254 185 424 632 to enquire about cottages, wellness services, or to arrange a visit.",
      "/contact",
    ),
});

function ContactPage() {
  return (
    <SiteLayout>
      <section className="page-header-band">
        <div className="container">
          <h1>Contact &amp; Plan a Visit</h1>
          <p className="page-header-lead">
            Whether you are planning your own next chapter or exploring Cedar Retreat Nanyuki on
            behalf of a parent, reach out by phone, email, or WhatsApp.
          </p>
        </div>
      </section>

      <section className="section-band">
        <div className="container visit-grid">
          <div>
            <h2 className="editorial-heading">Direct Contact &amp; Location</h2>
            <ul className="ruled-list" style={{ marginTop: "24px" }}>
              <li className="ruled-list-item">
                <h3>Telephone</h3>
                <p>
                  <a className="quiet-link" href={`tel:${cedarContact.phoneLink}`}>
                    {cedarContact.phoneNumber}
                  </a>
                </p>
              </li>
              <li className="ruled-list-item">
                <h3>Email</h3>
                <p>
                  <a className="quiet-link" href={`mailto:${cedarContact.email}`}>
                    {cedarContact.email}
                  </a>
                </p>
              </li>
              <li className="ruled-list-item">
                <h3>WhatsApp</h3>
                <p>
                  <a
                    className="quiet-link"
                    href={`https://wa.me/${cedarContact.whatsappLink}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Message us on WhatsApp
                  </a>
                </p>
              </li>
              <li className="ruled-list-item">
                <h3>Address &amp; Travel</h3>
                <p>{cedarContact.location}</p>
                <p>
                  Conveniently connected via Nanyuki Airstrip to Nairobi’s domestic and
                  international airports.
                </p>
                <p style={{ marginTop: "8px" }}>
                  <a
                    className="quiet-link"
                    href="https://maps.google.com/?q=Nanyuki,Kenya"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open Nanyuki in Google Maps
                  </a>
                </p>
              </li>
            </ul>

            <iframe
              className="map-frame"
              title="Map of Nanyuki, Kenya"
              src="https://www.openstreetmap.org/export/embed.html?bbox=37.02%2C-0.04%2C37.12%2C0.06&layer=mapnik"
              loading="lazy"
            />
          </div>

          <VisitRequestForm />
        </div>
      </section>
    </SiteLayout>
  );
}
