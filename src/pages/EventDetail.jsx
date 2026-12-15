import { Navigate, useParams } from "react-router-dom";
import { events as staticEvents } from "../data";
import { useContent } from "../content";
import {
  ArrowLink,
  PageHero,
  Reveal,
  StatusBadge,
} from "../components/Ui";

export default function EventDetail() {
  const { slug } = useParams();
  const events = useContent("events", staticEvents);
  const event = events.find((item) => item.slug === slug);

  if (!event) return <Navigate to="/events" replace />;

  return (
    <>
      <PageHero
        kicker={`EVENT / ${event.category.toUpperCase()}`}
        title={event.name}
        description={event.statusDetail}
        index="QC / EVENT DETAIL"
      />
      <section className="content-section section-shell">
        <Reveal className="detail-intro">
          <StatusBadge>{event.status}</StatusBadge>
          <p>{event.detail}</p>
        </Reveal>
        <div className="detail-grid">
          <Reveal className="detail-panel">
            <span className="meta-label">ORGANIZER</span>
            <p>{event.organiser}</p>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">LOCATION / FORMAT</span>
            <p>{event.location}</p>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">DATE</span>
            <p>{event.date}</p>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">TIME</span>
            <p>{event.time || "Time to be confirmed"}</p>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">REGISTRATION DEADLINE</span>
            <p>{event.deadline}</p>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">DEADLINE TIME</span>
            <p>{event.deadlineTime || "Time to be confirmed"}</p>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">PARTICIPATION STATUS</span>
            <p>{event.participationStatus || "Not confirmed"}</p>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">TEAM LEADER</span>
            <p>{event.teamLeader || "To be confirmed"}</p>
          </Reveal>
          <Reveal className="detail-panel">
            <span className="meta-label">TEAM MEMBERS</span>
            <ul>
              {(event.teamMembers || []).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
        <Reveal className="project-actions">
          {event.registrationUrl ? (
            <ArrowLink
              to={event.registrationUrl}
              external
              className="primary-button"
            >
              Official registration
            </ArrowLink>
          ) : (
            <span className="secondary-button disabled-link">
              Official registration link not yet verified
            </span>
          )}
          <ArrowLink to="/events" className="text-link">
            Back to events
          </ArrowLink>
        </Reveal>
      </section>
    </>
  );
}
