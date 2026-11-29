import type { FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { SiteLayout } from "@/components/SiteLayout";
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
  function handleVisitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const visitorPhone = String(formData.get("phone") ?? "").trim();
    const relationship = String(formData.get("relationship") ?? "").trim();
    const visitDate = String(formData.get("visit-date") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();

    const request = [
      "Hello Cedar Retreat Nanyuki, I would like to arrange a visit.",
      `Name: ${name}`,
      `Phone: ${visitorPhone}`,
      relationship ? `Enquiring for: ${relationship}` : "",
      visitDate ? `Preferred date: ${visitDate}` : "",
      message ? `Message: ${message}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(
      `https://wa.me/${cedarContact.whatsappLink}?text=${encodeURIComponent(request)}`,
      "_blank",
      "noopener,noreferrer",
    );
  }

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

          <form className="visit-form-card" onSubmit={handleVisitRequest}>
            <h3>Plan a visit</h3>
            <p className="visit-form-sub">Tell us a little, and we’ll take it from there.</p>

            <label className="form-field">
              <span>Your name</span>
              <input name="name" type="text" autoComplete="name" required />
            </label>

            <label className="form-field">
              <span>Your phone number</span>
              <input name="phone" type="tel" autoComplete="tel" required />
            </label>

            <label className="form-field">
              <span>
                Who are you enquiring for? <em>Optional</em>
              </span>
              <select name="relationship" defaultValue="">
                <option value="">Select an option</option>
                <option value="Myself">Myself</option>
                <option value="A parent or family member">A parent or family member</option>
                <option value="A couple">A couple</option>
              </select>
            </label>

            <label className="form-field">
              <span>
                Preferred visit date <em>Optional</em>
              </span>
              <input name="visit-date" type="date" />
            </label>

            <label className="form-field">
              <span>
                Anything you’d like us to know? <em>Optional</em>
              </span>
              <textarea name="message" rows={3} />
            </label>

            <button type="submit" className="btn-primary form-submit-btn">
              Continue in WhatsApp
            </button>

            <p className="form-note">
              WhatsApp opens with your visit request ready to send. Please leave out private health
              details.
            </p>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
