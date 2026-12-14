"use client";
import { useState } from "react";
import { SiteFooter, SiteHeader } from "../site-chrome";

const FORM_URL = "https://formspree.io/f/mvkrabjn";

export default function EnquirePage() {
  const [status, setStatus] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setStatus("sending");
    setErrorMsg("");
    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form),
      });
      if (res.ok) {
        setStatus("sent");
        form.reset();
      } else {
        const data = await res.json().catch(() => null);
        setErrorMsg(
          data?.errors?.map((err) => err.message).join(" ") ||
            "Something went wrong. Please try again."
        );
        setStatus("error");
      }
    } catch {
      setErrorMsg("Could not send. Please check your connection and try again.");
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
            {/* Email subject line for you */}
            <input type="hidden" name="_subject" value="New enquiry — Setare Studio" />
            {/* Spam trap: real visitors never see or fill this */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" style={{ display: "none" }} />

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

            {status === "error" && <p className="success">{errorMsg}</p>}
          </form>
        )}
      </section>
      <SiteFooter />
    </main>
  );
}
