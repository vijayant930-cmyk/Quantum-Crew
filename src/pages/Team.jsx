import { futureStructure, team as staticTeam } from "../data";
import { useContent } from "../content";
import { PageHero, Reveal, SectionHeading } from "../components/Ui";

export default function Team() {
  const team = useContent("team", staticTeam);

  return (
    <>
      <PageHero
        kicker="TEAM / FOUNDING CREW"
        title="The people "
        accent="building the foundation."
        description="The founding team is listed in the exact confirmed order. Roles, biographies and social profiles remain to be formalised."
        index="QC / 006"
      />

      <section className="content-section section-shell">
        <SectionHeading
          kicker="01 / FOUNDERS"
          title="Four perspectives. "
          accent="One shared start."
          aside="The following names are confirmed as the founding team. No official title has been assigned."
        />
        <div className="team-grid">
          {team.map((member, index) => (
            <Reveal className="team-card" key={member.name}>
              <span className="person-no">FOUNDER / 0{index + 1}</span>
              <div className="avatar">{member.name.slice(0, 1)}</div>
              <h3>{member.name}</h3>
              <span className="meta-label">{member.role}</span>
              {member.isTeamLeader && (
                <span className="status-badge">Team leader</span>
              )}
              <p>{member.interests}</p>
              <p>{member.bio}</p>
              {member.instagramUrl ? (
                <a
                  className="profile-placeholder"
                  href={member.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Instagram ↗
                </a>
              ) : (
                <span className="profile-placeholder">
                  Instagram — to be added
                </span>
              )}
            </Reveal>
          ))}
        </div>
      </section>

      <section className="content-section section-shell">
        <SectionHeading
          kicker="02 / FUTURE STRUCTURE"
          title="A proposed "
          accent="team architecture."
          aside="This structure is a plan, not a list of confirmed appointments."
        />
        <Reveal className="future-grid">
          {futureStructure.map((item, index) => (
            <article key={item}>
              <span>PROPOSED / 0{index + 1}</span>
              <h3>{item}</h3>
            </article>
          ))}
        </Reveal>
        <Reveal className="honesty-callout">
          <span>STATUS NOTE</span>
          <p>
            Proposed divisions and future appointments are not confirmed
            positions. Roles will be announced only when formally agreed.
          </p>
        </Reveal>
      </section>
    </>
  );
}
