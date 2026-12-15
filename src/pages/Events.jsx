import { events as staticEvents } from "../data";
import { useContent } from "../content";
import {
  ArrowLink,
  PageHero,
  Reveal,
  SectionHeading,
  StatusBadge,
} from "../components/Ui";

const categories = [
  "Hackathons",
  "Coding competitions",
  "Technical events",
  "Workshops",
  "Seminars",
  "Internal build sessions",
];

export default function Events() {
  const events = useContent("events", staticEvents);

  return (
    <>
      <PageHero
        kicker="EVENTS / OPPORTUNITY PIPELINE"
        title="Plan honestly. "
        accent="Publish when verified."
        description="A dedicated system for hackathons, competitions, workshops and internal build sessions."
        index="QC / 005"
      />

      <section className="content-section section-shell">
        <SectionHeading
          kicker="01 / CATEGORIES"
          title="A flexible "
          accent="event system."
          aside="Entries can be updated as official details are verified."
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
          title="Planning entries "
          accent="not claims."
          aside="No event date, selection, result or registration link is invented."
        />
        <div className="event-list detailed">
          {events.map((event) => (
            <Reveal className="event-row" key={event.slug}>
              <div>
                <span className="card-category">{event.category}</span>
                <h3>{event.name}</h3>
                <p>{event.organiser}</p>
              </div>
              <div>
                <span className="meta-label">LOCATION</span>
                <p>{event.location}</p>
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
        <Reveal className="honesty-callout">
          <span>VERIFICATION RULE</span>
          <p>
            An entry moves to upcoming or registration-open only after the
            current edition, official link and dates are confirmed.
          </p>
        </Reveal>
      </section>
    </>
  );
}
