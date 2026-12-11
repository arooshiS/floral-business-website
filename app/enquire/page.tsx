"use client";
import { useState } from "react";
import { SiteFooter, SiteHeader } from "../site-chrome";

export default function EnquirePage() {
  const [status, setStatus] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    try {
      const res = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(e.target),
      });
      if (res.ok) {
        setStatus("sent");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
  <main>
  <SiteHeader />
  <section className="enquire-page">
    <div className="enquire-intro">
      <p className="kicker">Enquiries / 2026—27</p>
      <h1>
        Share<br /><em>your vision.</em>
      </h1>
      <p>
        Tell us about your event or occasion, the location, your desired colors and style, and whether you&apos;re envisioning an arrangement or a bouquet—plus a link to your moodboard if you have one. We&apos;ll be in touch within two days.
      </p>
      <div className="enquire-mark" aria-hidden="true">✺</div>
    </div>


        {status === "sent" ? (
          <p className="success">Thank you. Your enquiry has been received, and we&apos;ll be in touch soon.</p>
        ) : (
          <form className="enquiry-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <label>
                <span className="field-count">01</span>
                Name
                <input type="text" name="name" autoComplete="name" required />
              </label>
              <label>
                <span className="field-count">02</span>
                Email address
                <input type="email" name="email" autoComplete="email" required />
              </label>
            </div>

            <div className="form-row">
              <label>
                <span className="field-count">03</span>
                Budget
                <select name="budget" required defaultValue="">
                  <option value="" disabled>Select a range</option>
                  <option>Under $500</option>
                  <option>$500 – $1,500</option>
                  <option>$1,500 – $5,000</option>
                  <option>$5,000+</option>
                </select>
              </label>
              <label>
                <span className="field-count">04</span>
                Phone number
                <input type="tel" name="phone" autoComplete="tel" inputMode="tel" />
              </label>
            </div>

            <label>
              <span className="field-count">05</span>
              Event date
              <input type="date" name="date" />
            </label>

            <label>
              <span className="field-count">06</span>
              Event details
              <textarea name="details" rows="5" required />
            </label>

            <button type="submit" disabled={status === "sending"}>
              <span>{status === "sending" ? "Sending…" : "Send enquiry"}</span>
              <span>↗</span>
            </button>

            {status === "error" && (
              <p className="success">Something went wrong. Please try again.</p>
            )}
          </form>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
