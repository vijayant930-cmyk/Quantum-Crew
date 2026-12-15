import { useState } from "react";
import { divisions, faqs } from "../data";
import { PageHero, Reveal, SectionHeading } from "../components/Ui";

const apiUrl = import.meta.env.VITE_CONTENT_API_URL?.trim().replace(/\/+$/, "");
const formEndpoint = import.meta.env.VITE_MEMBERSHIP_FORM_ENDPOINT?.trim();

export default function Join() {
  const [status, setStatus] = useState({ type: "idle", message: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      setStatus({
        type: "error",
        message: "Please complete all required fields.",
      });
      return;
    }

    if (!apiUrl && !formEndpoint) {
      setStatus({
        type: "error",
        message:
          "The membership form backend is not configured yet. Your information has not been submitted or stored.",
      });
      return;
    }

    setStatus({ type: "submitting", message: "Submitting your interest…" });

    try {
      const response = await fetch(
        apiUrl ? `${apiUrl}/api/applications` : formEndpoint,
        {
          method: "POST",
          headers: apiUrl
            ? { "Content-Type": "application/json", Accept: "application/json" }
            : { Accept: "application/json" },
          body: apiUrl
            ? JSON.stringify({
                fullName: form.fullName.value.trim(),
                email: form.email.value.trim(),
                phone: form.phone.value.trim(),
                college: form.college.value.trim(),
                degree: form.degree.value.trim(),
                academicYear: form.academicYear.value,
                city: form.city.value.trim(),
                area: form.area.value,
                skills: form.skills.value.trim(),
                portfolio: form.portfolio.value.trim(),
                linkedin: form.linkedin.value.trim(),
                why: form.why.value.trim(),
                contribute: form.contribute.value.trim(),
                privacyConsent: form.privacyConsent.checked,
                website: form.website.value,
              })
            : new FormData(form),
        },
      );

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      const body = await response.json().catch(() => ({}));
      form.reset();
      setStatus({
        type: "success",
        message:
          body.status === "stored"
            ? "Your interest was received and stored."
            : "Your interest was submitted to the configured form backend.",
      });
    } catch (error) {
      setStatus({
        type: "error",
        message:
          "The submission could not be completed. Your information was not confirmed as stored.",
      });
    }
  }

  return (
    <>
      <PageHero
        kicker="JOIN / EXPRESS INTEREST"
        title="Your skills matter. "
        accent="Your curiosity too."
        description="Students from different universities, colleges, branches and academic years can express interest in contributing."
        index="QC / 007"
      />

      <section className="content-section section-shell">
        <SectionHeading
          kicker="01 / WHY JOIN"
          title="Work with people "
          accent="who want to make."
          aside="Quantum Crew is being developed as a multidisciplinary, student-led collective."
        />
        <Reveal className="join-reasons">
          <article>
            <span>01</span>
            <h3>Build useful work</h3>
            <p>Explore ideas, test assumptions and contribute to practical projects.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Learn with peers</h3>
            <p>Share knowledge through workshops, discussions and mentorship.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Prepare for challenges</h3>
            <p>Practice teamwork and problem solving for technical competitions.</p>
          </article>
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="02 / AVAILABLE DIVISIONS"
          title="Choose where "
          accent="you want to contribute."
        />
        <div className="division-grid">
          {divisions.map((division) => (
            <Reveal className="division-card" key={division.id}>
              <span className="division-label">{division.label}</span>
              <h3>{division.name}</h3>
              <p>{division.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="03 / WHAT WE EXPECT"
          title="Curiosity, care "
          accent="and accountability."
        />
        <Reveal className="expectations">
          <p>Be willing to learn and ask useful questions.</p>
          <p>Communicate clearly and respect different strengths.</p>
          <p>Take ownership of agreed tasks and document your work.</p>
          <p>Be honest about availability, assumptions and uncertainty.</p>
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="04 / APPLICATION"
          title="Tell us where "
          accent="you want to contribute."
          aside="Required fields are marked. The form is not a fake submission system."
        />
        <Reveal className="form-shell">
          <form onSubmit={handleSubmit} noValidate={false}>
            <div className="form-grid">
              <label>
                Full name *
                <input name="fullName" type="text" required autoComplete="name" />
              </label>
              <label>
                Email address *
                <input name="email" type="email" required autoComplete="email" />
              </label>
              <label>
                Phone number
                <input name="phone" type="tel" autoComplete="tel" />
              </label>
              <label>
                College / university *
                <input name="college" type="text" required />
              </label>
              <label>
                Degree and branch *
                <input name="degree" type="text" required />
              </label>
              <label>
                Current academic year *
                <select name="academicYear" required defaultValue="">
                  <option value="" disabled>
                    Select year
                  </option>
                  <option>First year</option>
                  <option>Second year</option>
                  <option>Third year</option>
                  <option>Fourth year</option>
                  <option>Postgraduate</option>
                  <option>Other</option>
                </select>
              </label>
              <label>
                City *
                <input name="city" type="text" required />
              </label>
              <label>
                Area of interest *
                <select name="area" required defaultValue="">
                  <option value="" disabled>
                    Select area
                  </option>
                  {divisions.map((division) => (
                    <option key={division.id}>{division.name}</option>
                  ))}
                  <option>Multiple areas</option>
                </select>
              </label>
              <label className="full-width">
                Technical skills *
                <textarea
                  name="skills"
                  required
                  rows="3"
                  placeholder="List relevant skills, tools or subjects."
                />
              </label>
              <label>
                Portfolio / GitHub URL
                <input name="portfolio" type="url" placeholder="https://" />
              </label>
              <label>
                LinkedIn URL
                <input name="linkedin" type="url" placeholder="https://" />
              </label>
              <label className="full-width">
                Why do you want to join? *
                <textarea name="why" required rows="4" />
              </label>
              <label className="full-width">
                What would you like to contribute? *
                <textarea name="contribute" required rows="4" />
              </label>
              <label className="honeypot" aria-hidden="true">
                Website
                <input name="website" type="text" tabIndex="-1" autoComplete="off" />
              </label>
            </div>
            <label className="privacy-check">
              <input name="privacyConsent" type="checkbox" required />
              <span>
                I agree that the information may be used to review my expression
                of interest and contact me about Quantum Crew.
              </span>
            </label>
            <p className="privacy-note">
              Privacy: applicant information is sent to the configured backend
              for review. Do not submit confidential information. Applications
              are used only for Quantum Crew membership review and follow-up.
            </p>
            <button
              className="primary-button"
              type="submit"
              disabled={status.type === "submitting"}
            >
              {status.type === "submitting"
                ? "Submitting…"
                : "Submit expression of interest"}
            </button>
            <div
              className={`form-status ${status.type}`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </div>
          </form>
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="05 / FREQUENTLY ASKED"
          title="Questions "
          accent="before you apply."
        />
        <div className="faq-list">
          {faqs.map((faq) => (
            <Reveal className="faq-row" key={faq.question}>
              <h3>{faq.question}</h3>
              <p>{faq.answer}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
