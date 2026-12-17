import { Link } from "react-router-dom";
import { founders } from "../data";
import { PageHero, Reveal, SectionHeading } from "../components/Ui";

export default function Team() {
  return (
    <>
      <PageHero
        kicker="TEAM / FOUNDING CREW"
        title="The people "
        accent="building what comes next."
        description="Four founders, four leadership domains, and a shared responsibility for Quantum Crew's direction."
        index="QC / 006"
      />

      <section className="content-section section-shell">
        <SectionHeading
          kicker="01 / FOUNDERS"
          title="Leadership, "
          accent="with intent."
          aside="Meet the founding team. Open a profile for each founder's responsibilities, skills, projects and vision."
        />
        <div className="team-grid">
          {founders.map((founder, index) => (
            <Reveal className="team-card founder-card" key={founder.slug}>
              <Link
                className="founder-card-link"
                to={`/team/${founder.slug}`}
                aria-label={`View ${founder.name}'s profile`}
              >
                {founder.portrait ? (
                  <img
                    className="avatar founder-card-portrait"
                    src={founder.portrait}
                    alt={founder.name}
                  />
                ) : (
                  <div
                    className="avatar founder-card-portrait portrait-placeholder"
                    role="img"
                    aria-label={`Portrait of ${founder.name} to be added`}
                  >
                    <span>{founder.name.slice(0, 1)}</span>
                    <small>PORTRAIT TO BE ADDED</small>
                  </div>
                )}
                <span className="person-no">FOUNDING MEMBER / 0{index + 1}</span>
                <h3>{founder.name}</h3>
                <span className="founder-designation">{founder.designation}</span>
                <span className="founder-branch">{founder.academicBranch}</span>
                <p>{founder.tagline}</p>
                <span className="card-link">
                  View Profile <span aria-hidden="true">↗</span>
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="02 / FOUNDERS' COUNCIL"
          title="Shared governance. "
          accent="Shared accountability."
          aside="All four founders belong to the Founders' Council and have equal voting rights on major decisions."
        />
        <Reveal className="council-grid">
          {founders.map((founder, index) => (
            <article key={founder.slug}>
              <span>COUNCIL MEMBER / 0{index + 1}</span>
              <h3>{founder.name}</h3>
              <p>{founder.designation}</p>
            </article>
          ))}
        </Reveal>
        <Reveal className="honesty-callout council-rule">
          <span>DECISION RULE</span>
          <p>
            Each founder has an equal vote. Major decisions require at least
            three of the four votes.
          </p>
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="03 / GROW WITH US"
          title="Become part of "
          accent="Quantum Crew."
          aside="Bring your perspective to a growing, multidisciplinary student-led technology collective."
        />
        <Reveal className="category-list recruitment-areas">
          {[
            "Technology & Engineering",
            "Research & Innovation",
            "Projects & Development",
            "Competitions & Hackathons",
            "Marketing & Communications",
            "Finance & Partnerships",
            "Administration & Operations",
          ].map((area) => (
            <span key={area}>{area}</span>
          ))}
        </Reveal>
        <Reveal className="recruitment-cta">
          <p>
            Interested in contributing? Tell us about your skills and the work
            you want to explore.
          </p>
          <Link className="primary-button" to="/join">
            Join Quantum Crew <span aria-hidden="true">↗</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
