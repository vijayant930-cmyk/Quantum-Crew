import { Navigate, useParams } from "react-router-dom";
import { projects as staticProjects } from "../data";
import { useContent } from "../content";
import {
  ArrowLink,
  PageHero,
  Reveal,
  StatusBadge,
} from "../components/Ui";

export default function ProjectDetail() {
  const { slug } = useParams();
  const projects = useContent("projects", staticProjects);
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
              {(project.teamMembers || project.team || []).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">TEAM LEADER</span>
            <p>{project.teamLeader || "To be confirmed"}</p>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">PROJECT TIMELINE</span>
            <p>
              Start: {project.startDate || "To be confirmed"}
              <br />
              End: {project.endDate || "To be confirmed"}
            </p>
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
