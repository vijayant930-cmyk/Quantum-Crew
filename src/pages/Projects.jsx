import { projects as staticProjects } from "../data";
import { useContent } from "../content";
import {
  ArrowLink,
  PageHero,
  Reveal,
  SectionHeading,
  StatusBadge,
} from "../components/Ui";

const categories = [
  "Artificial Intelligence",
  "Machine Learning",
  "Web Development",
  "Electronics & IoT",
  "Research",
  "Innovation",
];

export default function Projects() {
  const projects = useContent("projects", staticProjects);

  return (
    <>
      <PageHero
        kicker="PROJECTS / WORK LOG"
        title="Real work. "
        accent="Clear context."
        description="A growing portfolio of founder/team project showcases. Official Quantum Crew adoption is stated only when confirmed."
        index="QC / 004"
      />

      <section className="content-section section-shell">
        <SectionHeading
          kicker="01 / CATEGORIES"
          title="A portfolio "
          accent="built to expand."
          aside="The project architecture supports new entries across the listed categories."
        />
        <Reveal className="category-list">
          {categories.map((category) => (
            <span key={category}>{category}</span>
          ))}
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="02 / CURRENT ENTRIES"
          title="Founder/team "
          accent="project showcases."
          aside="These entries are intentionally distinguished from official Quantum Crew projects."
        />
        <div className="project-grid detailed">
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
                View details
              </ArrowLink>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section section-shell">
        <Reveal className="honesty-callout">
          <span>CONTENT NOTE</span>
          <p>
            Technologies, contributors and project achievements are shown only
            when confirmed. Unconfirmed details remain explicitly marked.
          </p>
        </Reveal>
      </section>
    </>
  );
}
