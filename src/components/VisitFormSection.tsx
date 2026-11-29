import type { FormEvent } from "react";

import { cedarContact } from "@/lib/cedar-content";

export function VisitFormSection({
  heading = "Plan a visit to Cedar Retreat Nanyuki",
  description = "Whether you are considering Cedar Retreat for yourself or on behalf of a parent, our team welcomes personal visits and unhurried conversations.",
}: {
  heading?: string;
  description?: string;
}) {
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
    <section className="section-band section-band-forest" id="visit" aria-labelledby="visit-title">
      <div className="container visit-grid">
        <div>
          <h2 className="editorial-heading" id="visit-title">
            {heading}
          </h2>
          <p style={{ marginTop: "18px", maxWidth: "46ch", opacity: 0.9 }}>{description}</p>

          <ul className="visit-contact-list">
            <li>
              <small>Telephone &amp; WhatsApp</small>
              <a href={`tel:${cedarContact.phoneLink}`}>{cedarContact.phoneNumber}</a>
            </li>
            <li>
              <small>Email</small>
              <a href={`mailto:${cedarContact.email}`}>{cedarContact.email}</a>
            </li>
            <li>
              <small>Location</small>
              <strong>{cedarContact.location}</strong>
            </li>
          </ul>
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
  );
}
