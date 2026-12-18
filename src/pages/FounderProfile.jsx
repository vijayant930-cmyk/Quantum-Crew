import { Link, Navigate, useParams } from "react-router-dom";
import { founders } from "../data";
import { Reveal, SectionHeading } from "../components/Ui";

function Portrait({ founder, detailed = false }) {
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
      <span>
        {detailed ? founder.name.slice(0, 2).toUpperCase() : founder.name.slice(0, 1)}
      </span>
      <small>
        {detailed ? "APPROVED PORTRAIT NOT PROVIDED" : "PORTRAIT TO BE ADDED"}
      </small>
    </div>
  );
}

function SocialIcon({ label }) {
  if (label === "LinkedIn") {
    return (
      <span className="profile-social-icon linkedin-icon" aria-hidden="true">
        in
      </span>
    );
  }

  return (
    <svg
      className="profile-social-icon"
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.67 1.25 3.32.96.1-.74.4-1.25.73-1.54-2.58-.29-5.3-1.29-5.3-5.73 0-1.27.45-2.3 1.18-3.11-.12-.29-.51-1.48.11-3.08 0 0 .96-.31 3.16 1.18a10.94 10.94 0 0 1 5.76 0c2.2-1.49 3.15-1.18 3.15-1.18.63 1.6.24 2.79.12 3.08.74.81 1.18 1.84 1.18 3.11 0 4.45-2.73 5.44-5.33 5.73.42.37.78 1.07.78 2.16v3.2c0 .31.21.68.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function SuryanshProfile({ founder, previousFounder, nextFounder }) {
  const scrollToAbout = () => {
    document.getElementById("suryansh-about")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <article className="founder-profile profile-enter suryansh-profile">
      <section className="suryansh-hero section-shell">
        <Link className="text-link back-to-team" to="/team">
          <span aria-hidden="true">←</span> Back to Team
        </Link>
        <div className="suryansh-hero-grid">
          <div className="suryansh-portrait-wrap">
            <div className="portrait-index" aria-hidden="true">
              QC / R&amp;D — 01
            </div>
            <Portrait founder={founder} detailed />
            <div className="portrait-caption">
              <span>RESEARCH / ENGINEERING</span>
              <span>QUANTUM CREW</span>
            </div>
          </div>
          <div className="suryansh-hero-content">
            <div className="suryansh-eyebrow">
              <span aria-hidden="true" />
              FOUNDING TEAM <i>/</i> RESEARCH &amp; DEVELOPMENT
            </div>
            <p className="hero-pretitle">{founder.designation}</p>
            <h1>{founder.name}</h1>
            <p className="suryansh-headline">
              Researching ideas. <span>Engineering solutions.</span> Building
              what&apos;s next.
            </p>
            <p className="suryansh-introduction">{founder.introduction}</p>
            <p className="suryansh-education">{founder.academicBackground}</p>
            <div className="suryansh-hero-actions">
              {founder.socialLinks.map((link) => (
                <a
                  className="suryansh-social-button"
                  href={link.url}
                  key={link.label}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <SocialIcon label={link.label} />
                  {link.label}
                  <span className="external-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              ))}
            </div>
            <button
              className="suryansh-scroll-cue"
              type="button"
              onClick={scrollToAbout}
              aria-label="Scroll to about Suryansh"
            >
              <span className="scroll-cue-line" aria-hidden="true" />
              <span>SCROLL TO EXPLORE</span>
              <span className="scroll-cue-arrow" aria-hidden="true">
                ↓
              </span>
            </button>
          </div>
        </div>
        <div className="suryansh-hero-index" aria-hidden="true">
          <span>01</span>
          <span>PROFILE / QUANTUM CREW</span>
        </div>
      </section>

      <section
        className="suryansh-section section-shell suryansh-about"
        id="suryansh-about"
        aria-labelledby="suryansh-about-title"
      >
        <div className="suryansh-section-heading">
          <span className="suryansh-kicker">01 / BACKGROUND</span>
          <h2 id="suryansh-about-title">A little about my work</h2>
        </div>
        <div className="suryansh-about-copy">
          <p>
            I am a Computer Science student specialising in Artificial
            Intelligence and Machine Learning, interested in building
            technology that solves meaningful problems.
          </p>
          <p>
            My interests span software development, AI/ML, research, and
            product engineering. I enjoy breaking complex problems into
            manageable parts, experimenting with ideas, and developing
            practical implementations.
          </p>
          <p>
            Beyond individual projects, I am interested in building
            collaborative environments where people can research, experiment,
            learn, and create together.
          </p>
        </div>
      </section>

      <section
        className="suryansh-section section-shell"
        aria-labelledby="suryansh-skills-title"
      >
        <div className="suryansh-section-heading">
          <span className="suryansh-kicker">02 / TOOLKIT</span>
          <h2 id="suryansh-skills-title">Technical skills</h2>
          <p>
            Areas I work with and continue to develop. No proficiency scores or
            expert claims.
          </p>
        </div>
        <div className="suryansh-skill-grid">
          {founder.skillGroups.map((group, index) => (
            <Reveal
              as="article"
              className="suryansh-skill-card"
              key={group.name}
            >
              <span className="skill-card-index">0{index + 1}</span>
              <h3>{group.name}</h3>
              <ul>
                {group.items.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="suryansh-section section-shell suryansh-projects"
        aria-labelledby="suryansh-projects-title"
      >
        <div className="suryansh-section-heading">
          <span className="suryansh-kicker">03 / SELECTED WORK</span>
          <h2 id="suryansh-projects-title">Selected projects &amp; experience</h2>
          <p>
            A snapshot of ongoing work and experience. Details are limited to
            what is available in the linked project information.
          </p>
        </div>
        <div className="suryansh-project-grid">
          {founder.projects.map((project, index) => (
            <Reveal
              as="article"
              className="suryansh-project-card"
              key={project.name}
            >
              <div className="project-card-topline">
                <span>0{index + 1} / PROJECT</span>
                <span className="project-status">{project.status}</span>
              </div>
              <p className="project-category">{project.category}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <dl className="suryansh-project-details">
                <div>
                  <dt>Problem space</dt>
                  <dd>{project.problem}</dd>
                </div>
                <div>
                  <dt>My contribution</dt>
                  <dd>{project.contribution}</dd>
                </div>
                <div>
                  <dt>Technology</dt>
                  <dd>
                    {project.technologies?.length
                      ? project.technologies.join(" · ")
                      : "Not documented yet."}
                  </dd>
                </div>
              </dl>
              <div className="suryansh-project-links">
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub repository <span aria-hidden="true">↗</span>
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Project website <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
              {project.ownership && (
                <p className="project-ownership">{project.ownership}</p>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="suryansh-section section-shell suryansh-role"
        aria-labelledby="suryansh-role-title"
      >
        <div className="suryansh-role-intro">
          <span className="suryansh-kicker">04 / QUANTUM CREW</span>
          <h2 id="suryansh-role-title">Research &amp; Development</h2>
          <p>{founder.contributions}</p>
        </div>
        <div className="suryansh-responsibilities">
          <span className="suryansh-kicker">CRDO / RESPONSIBILITIES</span>
          <ol>
            {founder.responsibilities.map((responsibility, index) => (
              <li key={responsibility}>
                <span>0{index + 1}</span>
                <p>{responsibility}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section
        className="suryansh-section section-shell"
        aria-labelledby="suryansh-research-title"
      >
        <div className="suryansh-section-heading">
          <span className="suryansh-kicker">05 / OPEN QUESTIONS</span>
          <h2 id="suryansh-research-title">Questions worth exploring.</h2>
          <p>
            Learning, exploration, and longer-term interests—kept distinct as
            they evolve.
          </p>
        </div>
        <div className="suryansh-research-grid">
          {founder.researchInterests.map((area, index) => (
            <Reveal
              as="article"
              className="suryansh-research-card"
              key={area.stage}
            >
              <span className="research-card-index">0{index + 1}</span>
              <h3>{area.stage}</h3>
              <ul>
                {area.items.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </section>

      <section
        className="suryansh-section section-shell"
        aria-labelledby="suryansh-journey-title"
      >
        <div className="suryansh-section-heading">
          <span className="suryansh-kicker">06 / JOURNEY</span>
          <h2 id="suryansh-journey-title">A path still taking shape</h2>
          <p>
            Milestones without dates where none have been verified. This
            timeline is designed to grow with the work.
          </p>
        </div>
        <ol className="suryansh-journey">
          {founder.journey.map((milestone, index) => (
            <li key={milestone.label}>
              <span className="journey-marker" aria-hidden="true" />
              <span className="journey-step">0{index + 1}</span>
              <div>
                <h3>{milestone.label}</h3>
                <p>{milestone.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section
        className="suryansh-contact section-shell"
        aria-labelledby="suryansh-contact-title"
      >
        <div>
          <span className="suryansh-kicker">07 / CONNECT</span>
          <h2 id="suryansh-contact-title">Let&apos;s build something meaningful.</h2>
          <p>
            I&apos;m interested in connecting with people who enjoy research,
            engineering, experimentation, and solving challenging problems.
          </p>
        </div>
        <div className="suryansh-contact-links">
          {founder.socialLinks.map((link) => (
            <a
              href={link.url}
              key={link.label}
              target="_blank"
              rel="noopener noreferrer"
            >
              <SocialIcon label={link.label} />
              <span>{link.label}</span>
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>

      <nav
        className="founder-pagination section-shell"
        aria-label="Founder profiles"
      >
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

export default function FounderProfile() {
  const { slug } = useParams();
  const founderIndex = founders.findIndex((founder) => founder.slug === slug);
  const founder = founders[founderIndex];

  if (!founder) return <Navigate to="/team" replace />;

  const previousFounder =
    founders[(founderIndex - 1 + founders.length) % founders.length];
  const nextFounder = founders[(founderIndex + 1) % founders.length];

  if (founder.slug === "suryansh") {
    return (
      <SuryanshProfile
        founder={founder}
        previousFounder={previousFounder}
        nextFounder={nextFounder}
      />
    );
  }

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
