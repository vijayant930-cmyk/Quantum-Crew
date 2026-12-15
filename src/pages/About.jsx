import { principles } from "../data";
import { PageHero, Reveal, SectionHeading } from "../components/Ui";

export default function About() {
  return (
    <>
      <PageHero
        kicker="ABOUT / THE COLLECTIVE"
        title="A serious space for "
        accent="student-led technology."
        description="Quantum Crew is developing into a multidisciplinary technology collective connecting students across colleges and universities."
        index="QC / 002"
      />

      <section className="content-section section-shell">
        <SectionHeading
          kicker="01 / WHO WE ARE"
          title="Independent by design. "
          accent="Collaborative by nature."
          aside="Quantum Crew is a developing organisation, not a claimed university programme or formally affiliated body."
        />
        <Reveal className="editorial-grid">
          <p>
            Quantum Crew is an independent, student-led technology collective
            for people who want to go beyond the classroom. It brings together
            different disciplines, perspectives and skill sets to learn,
            experiment and create.
          </p>
          <p>
            The collective is being built around useful work, honest
            documentation and shared responsibility. The team is still
            formalising structures, roles and programmes.
          </p>
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="02 / WHY WE EXIST"
          title="Curiosity should have "
          accent="somewhere to go."
        />
        <Reveal className="statement-grid">
          <article>
            <span>VISION</span>
            <h3>Build a connected multidisciplinary community.</h3>
            <p>
              A long-term vision of students from different colleges,
              universities and branches learning, researching and building
              together.
            </p>
          </article>
          <article>
            <span>MISSION</span>
            <h3>Turn interest into meaningful technical work.</h3>
            <p>
              Create routes for experimentation, team preparation, peer
              learning and practical contribution.
            </p>
          </article>
          <article>
            <span>PHILOSOPHY</span>
            <h3>Think beyond boundaries. Build beyond expectations.</h3>
            <p>
              Value progress over posturing, useful outcomes over empty claims
              and learning over the appearance of certainty.
            </p>
          </article>
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="03 / LONG-TERM DIRECTION"
          title="Build the foundation "
          accent="before the scale."
          aside="The current direction is to establish clear principles, useful programmes and accountable ways of working."
        />
        <Reveal className="direction-list">
          <div>
            <span>01</span>
            <p>Develop a credible research and prototyping programme.</p>
          </div>
          <div>
            <span>02</span>
            <p>Prepare members for hackathons and technical challenges.</p>
          </div>
          <div>
            <span>03</span>
            <p>Grow a welcoming peer-learning community.</p>
          </div>
          <div>
            <span>04</span>
            <p>Connect students across institutions without claiming affiliation.</p>
          </div>
        </Reveal>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="04 / WORKING PRINCIPLES"
          title="How we intend "
          accent="to work."
        />
        <div className="principle-list">
          {principles.map((principle) => (
            <Reveal className="principle-row" key={principle.number}>
              <span>{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
