import { useState, type FormEvent } from "react";

import { cedarContact } from "@/lib/cedar-content";

export function VisitFormSection({
  heading = "Plan a visit to Cedar Retreat Nanyuki",
  description = "Whether you are considering Cedar Retreat for yourself or on behalf of a parent, our team welcomes personal visits and unhurried conversations.",
}: {
  heading?: string;
  description?: string;
}) {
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

        <VisitRequestForm />
      </div>
    </section>
  );
}

export function VisitRequestForm() {
  const [submissionStatus, setSubmissionStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  async function handleVisitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    setSubmissionStatus("submitting");

    try {
      const response = await fetch("https://formspree.io/f/mdegrdoz", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });

      if (!response.ok) {
        throw new Error("Form submission failed");
      }

      form.reset();
      setSubmissionStatus("success");
    } catch {
      setSubmissionStatus("error");
    }
  }

  return (
    <form className="visit-form-card" onSubmit={handleVisitRequest} aria-busy={submissionStatus === "submitting"}>
      <h3>Plan a visit</h3>
      <p className="visit-form-sub">Tell us a little, and we’ll take it from there.</p>

      <input type="hidden" name="_subject" value="New Cedar Retreat visit request" />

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

      <button type="submit" className="btn-primary form-submit-btn" disabled={submissionStatus === "submitting"}>
        {submissionStatus === "submitting" ? "Sending…" : "Send visit request"}
      </button>

      <p className="form-note" role={submissionStatus === "error" ? "alert" : undefined} aria-live="polite">
        {submissionStatus === "success"
          ? "Your visit request has been submitted."
          : submissionStatus === "error"
            ? "We couldn’t send your request just now. Please try again or contact us by phone or email."
            : "Your request will be sent to Cedar Retreat Nanyuki. Please leave out private health details."}
      </p>
    </form>
  );
}
