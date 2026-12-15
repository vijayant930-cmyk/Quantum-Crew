import { divisions } from "../data";
import { ArrowLink, PageHero, Reveal } from "../components/Ui";

export default function Divisions() {
  return (
    <>
      <PageHero
        kicker="DIVISIONS / CORE PROGRAMMES"
        title="Three paths. "
        accent="One shared standard."
        description="Quantum Labs, Quantum Compete and Quantum Community are the three core programmes being developed."
        index="QC / 003"
      />

      <section className="content-section section-shell">
        {divisions.map((division, index) => (
          <Reveal className="division-detail" key={division.id}>
            <div className="division-detail-head">
              <span>QC / {division.number}</span>
              <h2>{division.name}</h2>
              <p>{division.description}</p>
            </div>
            <div className="detail-columns">
              <article>
                <span className="meta-label">OBJECTIVES</span>
                <ul>
                  {division.objectives.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article>
                <span className="meta-label">ACTIVITIES</span>
                <ul>
                  {division.activities.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
              <article>
                <span className="meta-label">SKILLS & ROLES</span>
                <ul>
                  {division.skills.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div>
            <div className="contribute-callout">
              <span>HOW TO CONTRIBUTE</span>
              <p>{division.contribute}</p>
              <ArrowLink to="/join" className="text-link">
                Express interest
              </ArrowLink>
            </div>
            {index < divisions.length - 1 && <div className="section-rule" />}
          </Reveal>
        ))}
      </section>
    </>
  );
}
