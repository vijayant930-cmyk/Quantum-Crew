import { Link } from "react-router-dom";
import {
  divisions,
  events as staticEvents,
  projects as staticProjects,
  team as staticTeam,
} from "../data";
import { useContent } from "../content";
import {
  ArrowLink,
  Reveal,
  SectionHeading,
  StatusBadge,
} from "../components/Ui";

export default function Home() {
  const projects = useContent("projects", staticProjects);
  const events = useContent("events", staticEvents);
  const team = useContent("team", staticTeam);

  return (
    <>
      <section className="home-hero section-shell">
        <div className="hero-grid" aria-hidden="true" />
        <div className="eyebrow">
          <span className="pulse" />
          INDEPENDENT · STUDENT-LED · BUILT TO EXPLORE
        </div>
        <h1>
          Ideas are only
          <span className="accent-text">the beginning.</span>
        </h1>
        <Reveal className="hero-bottom">
          <p>
            A student-led technology collective turning curiosity into
            experiments, ideas into projects, and individual ambition into
            collective progress.
          </p>
          <Link className="round-link" to="/about" aria-label="Discover Quantum Crew">
            ↓
          </Link>
        </Reveal>
        <div className="hero-index">
          <span>QC / 001</span>
          <span>LEARN — BUILD — EVOLVE</span>
        </div>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="01 / THE COLLECTIVE"
          title="Not just a club. "
          accent="A space to make things happen."
          aside="Quantum Crew brings together different disciplines, perspectives and skill sets to learn, experiment and create."
        />
        <Reveal className="about-preview">
          <p>
            We are an independent, student-led technology collective developing
            a multidisciplinary home for research, competition and collaborative
            learning.
          </p>
          <ArrowLink to="/about" className="text-link">
            Read our story
          </ArrowLink>
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="02 / THREE DIVISIONS"
          title="Where curiosity "
          accent="becomes action."
          aside="Different paths, one shared direction: keep learning and keep building."
        />
        <div className="division-grid">
          {divisions.map((division) => (
            <Reveal className="division-card" key={division.id}>
              <div className="card-top">
                <span>QC / {division.number}</span>
                <span className="card-symbol">↗</span>
              </div>
              <span className="division-label">{division.label}</span>
              <h3>{division.name}</h3>
              <p>{division.description}</p>
              <ArrowLink to="/divisions" className="card-link">
                Explore division
              </ArrowLink>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="03 / PROJECTS"
          title="Less noise. "
          accent="More making."
          aside="The current public project list contains founder/team showcases. Official Quantum Crew adoption is not assumed."
        />
        <div className="project-grid">
          {projects.map((project) => (
            <Reveal className="project-card" key={project.slug}>
              <div className="project-visual">
                <span>QC / PROJECT</span>
                <strong>{project.name.slice(0, 1)}</strong>
              </div>
              <span className="card-category">{project.category}</span>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <StatusBadge>{project.status}</StatusBadge>
              <ArrowLink
                to={`/projects/${project.slug}`}
                className="card-link"
              >
                View project
              </ArrowLink>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="04 / EVENTS"
          title="An opportunity "
          accent="pipeline."
          aside="Event entries remain clearly marked as planning until official details are verified."
        />
        <div className="event-list">
          {events.map((event) => (
            <Reveal className="event-row" key={event.slug}>
              <div>
                <span className="card-category">{event.category}</span>
                <h3>{event.name}</h3>
              </div>
              <div>
                <span className="meta-label">DATE</span>
                <p>{event.date}</p>
              </div>
              <StatusBadge>{event.status}</StatusBadge>
              <ArrowLink to={`/events/${event.slug}`} className="card-link">
                Details
              </ArrowLink>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="05 / FOUNDING TEAM"
          title="Four perspectives. "
          accent="One shared start."
          aside="The founding team is listed in the confirmed order. Roles and biographies remain to be formalised."
        />
        <div className="team-grid compact">
          {team.map((member, index) => (
            <Reveal className="team-card" key={member.name}>
              <span className="person-no">FOUNDER / 0{index + 1}</span>
              <div className="avatar">{member.name.slice(0, 1)}</div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="join-banner section-shell">
        <Reveal>
          <span className="section-kicker">06 / JOIN QUANTUM CREW</span>
          <h2>
            Your skills matter.
            <span className="accent-text">Your curiosity too.</span>
          </h2>
          <p>
            Students from different universities, colleges, branches and academic
            years can express interest in contributing.
          </p>
          <ArrowLink to="/join" className="primary-button">
            Express interest
          </ArrowLink>
        </Reveal>
      </section>
    </>
  );
}
