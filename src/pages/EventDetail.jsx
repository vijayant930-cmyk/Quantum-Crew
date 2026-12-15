import { Navigate, useParams } from "react-router-dom";
import { events } from "../data";
import {
  ArrowLink,
  PageHero,
  Reveal,
  StatusBadge,
} from "../components/Ui";

export default function EventDetail() {
  const { slug } = useParams();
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
            <span className="meta-label">REGISTRATION DEADLINE</span>
            <p>{event.deadline}</p>
          </Reveal>
        </div>
        <Reveal className="project-actions">
          <span className="secondary-button disabled-link">
            Official registration link not yet verified
          </span>
          <ArrowLink to="/events" className="text-link">
            Back to events
          </ArrowLink>
        </Reveal>
      </section>
    </>
  );
}
