import { Navigate, useParams } from "react-router-dom";
import { projects } from "../data";
import {
  ArrowLink,
  PageHero,
  Reveal,
  StatusBadge,
} from "../components/Ui";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);

  if (!project) return <Navigate to="/projects" replace />;

  return (
    <>
      <PageHero
        kicker={`PROJECT / ${project.category.toUpperCase()}`}
        title={project.name}
        description={project.summary}
        index="QC / PROJECT DETAIL"
      />
      <section className="content-section section-shell">
        <Reveal className="detail-intro">
          <StatusBadge>{project.status}</StatusBadge>
          <p>{project.detail}</p>
        </Reveal>
        <div className="detail-grid">
          <Reveal className="detail-panel">
            <span className="meta-label">PROBLEM BEING EXPLORED</span>
            <p>{project.problem}</p>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">TECHNOLOGIES</span>
            <ul>
              {project.technologies.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">TEAM MEMBERS</span>
            <ul>
              {project.team.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="project-actions">
          {project.liveUrl && (
            <ArrowLink
              to={project.liveUrl}
              external
              className="primary-button"
            >
              Visit live demo
            </ArrowLink>
          )}
          {project.githubUrl && (
            <ArrowLink
              to={project.githubUrl}
              external
              className="secondary-button"
            >
              View repository
            </ArrowLink>
          )}
          <ArrowLink to="/projects" className="text-link">
            Back to projects
          </ArrowLink>
        </Reveal>
      </section>
    </>
  );
}
