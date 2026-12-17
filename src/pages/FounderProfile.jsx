import { Link, Navigate, useParams } from "react-router-dom";
import { founders } from "../data";
import { Reveal, SectionHeading } from "../components/Ui";

function Portrait({ founder }) {
  if (founder.portrait) {
    return (
      <img
        className="profile-portrait"
        src={founder.portrait}
        alt={founder.name}
      />
    );
  }

  return (
    <div
      className="profile-portrait portrait-placeholder profile-portrait-placeholder"
      role="img"
      aria-label={`Portrait of ${founder.name} to be added`}
    >
      <span>{founder.name.slice(0, 1)}</span>
      <small>PORTRAIT TO BE ADDED</small>
    </div>
  );
}

export default function FounderProfile() {
  const { slug } = useParams();
  const founderIndex = founders.findIndex((founder) => founder.slug === slug);
  const founder = founders[founderIndex];

  if (!founder) return <Navigate to="/team" replace />;

  const previousFounder =
    founders[(founderIndex - 1 + founders.length) % founders.length];
  const nextFounder = founders[(founderIndex + 1) % founders.length];

  return (
    <article className="founder-profile profile-enter">
      <section className="founder-intro section-shell">
        <Link className="text-link back-to-team" to="/team">
          <span aria-hidden="true">←</span> Back to Team
        </Link>
        <div className="founder-intro-grid">
          <Portrait founder={founder} />
          <div className="founder-intro-content">
            <div className="eyebrow">
              <span className="pulse" />
              FOUNDING MEMBER / QUANTUM CREW
            </div>
            <h1>{founder.name}</h1>
            <p className="profile-designation">{founder.designation}</p>
            <p className="profile-branch">{founder.academicBranch}</p>
            <p className="profile-introduction">{founder.introduction}</p>
            <div className="profile-mission">
              <span>PERSONAL MISSION</span>
              <p>{founder.mission}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="01 / LEADERSHIP DOMAIN"
          title="Roles & "
          accent="responsibilities."
        />
        <Reveal className="profile-list-grid">
          {founder.responsibilities.map((responsibility, index) => (
            <article key={responsibility}>
              <span>0{index + 1}</span>
              <p>{responsibility}</p>
            </article>
          ))}
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="02 / EXPERTISE"
          title="Technical skills "
          accent="& strengths."
          aside="Skills are listed as provided; no proficiency levels are implied."
        />
        <Reveal className="category-list profile-skills">
          {founder.skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="03 / SELECTED WORK"
          title="Projects & "
          accent="experience."
          aside="Project ownership, links and technical details are included only where confirmed."
        />
        {founder.projects.length > 0 ? (
          <div className="founder-project-grid">
            {founder.projects.map((project) => (
              <Reveal className="founder-project" key={project.name}>
                <span className="section-kicker">PROJECT / EXPERIENCE</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                {project.ownership && (
                  <p className="project-ownership">{project.ownership}</p>
                )}
                <dl>
                  <div>
                    <dt>Contribution</dt>
                    <dd>{project.contribution}</dd>
                  </div>
                  {project.technologies?.length > 0 && (
                    <div>
                      <dt>Technology</dt>
                      <dd>{project.technologies.join(", ")}</dd>
                    </div>
                  )}
                  {project.status && (
                    <div>
                      <dt>Status</dt>
                      <dd>{project.status}</dd>
                    </div>
                  )}
                </dl>
                {project.url && (
                  <a
                    className="text-link"
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View project <span aria-hidden="true">↗</span>
                  </a>
                )}
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="honesty-callout project-placeholder">
            <span>PROJECT DETAILS</span>
            <p>{founder.projectNote}</p>
          </Reveal>
        )}
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="04 / QUANTUM CREW"
          title="Leadership & "
          accent="contributions."
        />
        <Reveal className="profile-contribution">
          <p>{founder.contributions}</p>
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="05 / THE WAY FORWARD"
          title="A vision for "
          accent="Quantum Crew."
        />
        <Reveal className="profile-vision">
          <span>VISION</span>
          <p>{founder.vision}</p>
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="06 / CONNECT"
          title="Contact & "
          accent="social links."
        />
        {founder.socialLinks.length > 0 ? (
          <div className="profile-social-links">
            {founder.socialLinks.map((link) => (
              <a
                className="text-link"
                href={link.url}
                key={link.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {link.label} <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        ) : (
          <p className="profile-empty-note">
            No professional social links have been provided.
          </p>
        )}
      </section>

      <nav className="founder-pagination section-shell" aria-label="Founder profiles">
        <Link to={`/team/${previousFounder.slug}`}>
          <span>← PREVIOUS FOUNDER</span>
          <strong>{previousFounder.name}</strong>
        </Link>
        <Link className="next-founder" to={`/team/${nextFounder.slug}`}>
          <span>NEXT FOUNDER →</span>
          <strong>{nextFounder.name}</strong>
        </Link>
      </nav>
    </article>
  );
}
