import { Metadata } from "next";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassTag } from "@/components/glass/GlassTag";
import { SectionHeading } from "@/components/glass/SectionHeading";
import { AnimatedText } from "@/components/glass/AnimatedText";
import { Principles } from "@/components/sections/Principles";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { Icon } from "@/components/icons/Icon";
import { SITE } from "@/content/site";
import { EDUCATION, AWARDS } from "@/content/experience";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Sam — a product engineer and interface designer working in Liquid Glass.",
};

export default function AboutPage() {
  return (
    <>
      <section style={{ paddingTop: "calc(var(--nav-h) + 80px)" }}>
        <div className="container">
          <span className="eyebrow">About</span>
          <AnimatedText
            as="h1"
            text={[
              "A studio of one,",
              "working at the seam of",
              "design and code.",
            ]}
            className="ink-text"
          />

          <div
            style={{
              marginTop: 48,
              display: "grid",
              gridTemplateColumns: "1.3fr 1fr",
              gap: 32,
            }}
            className="about-grid"
          >
            <GlassCard variant="strong" style={{ padding: 36 }}>
              <div className="stack" style={{ gap: 18 }}>
                <p style={{ fontFamily: "var(--f-display)", fontSize: "1.6rem", lineHeight: 1.3 }}>
                  I'm Sam. I design and engineer products for companies that
                  care about the details nobody asked for.
                </p>
                <p>
                  For seven years I've been shipping interfaces — from consumer
                  banking to spatial operating systems — always looking for the
                  place where craft stops being decoration and becomes structure.
                </p>
                <p>
                  Today that place is Liquid Glass: a discipline where surfaces
                  have mass, motion has grammar, and typography earns its keep.
                  I run <strong style={{ color: "var(--ink)" }}>Sam Studio</strong>,
                  a small practice taking on a few collaborations a year.
                </p>
                <p>
                  I live in {SITE.city}. When I'm not at the monitor I'm usually
                  reading poetry, writing about glass, or losing to my daughter
                  at chess.
                </p>
              </div>
            </GlassCard>

            <div className="stack" style={{ gap: 18 }}>
              <GlassCard style={{ padding: 26 }}>
                <span className="eyebrow">Right now</span>
                <div className="stack" style={{ gap: 10, marginTop: 14 }}>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span>Leading</span>
                    <span style={{ color: "var(--ink-mute)" }}>Halcyon OS</span>
                  </div>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span>Writing</span>
                    <span style={{ color: "var(--ink-mute)" }}>Glass, Book One</span>
                  </div>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span>Listening</span>
                    <span style={{ color: "var(--ink-mute)" }}>Nils Frahm · Music for Animals</span>
                  </div>
                  <div className="row" style={{ justifyContent: "space-between" }}>
                    <span>Reading</span>
                    <span style={{ color: "var(--ink-mute)" }}>The Rings of Saturn</span>
                  </div>
                </div>
              </GlassCard>

              <GlassCard variant="soft" style={{ padding: 22 }}>
                <span className="eyebrow">Say hi</span>
                <div className="stack" style={{ gap: 10, marginTop: 12 }}>
                  <a href={`mailto:${SITE.email}`} className="row" style={{ gap: 10 }}>
                    <Icon name="mail" size={16} /> {SITE.email}
                  </a>
                  <div className="row" style={{ gap: 10, color: "var(--ink-soft)" }}>
                    <Icon name="phone" size={16} /> {SITE.phone}
                  </div>
                  <div className="row" style={{ gap: 10, color: "var(--ink-soft)" }}>
                    <Icon name="pin" size={16} /> {SITE.city}
                  </div>
                </div>
              </GlassCard>

              <GlassCard variant="soft" style={{ padding: 22 }}>
                <span className="eyebrow">Languages</span>
                <div className="row" style={{ marginTop: 12 }}>
                  <GlassTag>English · native</GlassTag>
                  <GlassTag>Portuguese · fluent</GlassTag>
                  <GlassTag>French · fluent</GlassTag>
                  <GlassTag>Spanish · conversational</GlassTag>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHeading
            eyebrow="Recognition"
            title={["Nominations, wins,", "and kind features."]}
          />
          <GlassCard variant="strong" style={{ padding: 8, borderRadius: 22 }}>
            <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
              {AWARDS.map((a, i) => (
                <li
                  key={a.title + i}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "80px 1fr auto",
                    gap: 20,
                    padding: "22px 24px",
                    borderTop: i === 0 ? "none" : "1px solid rgba(255,255,255,0.06)",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontFamily: "var(--f-mono)",
                      color: "var(--ink-mute)",
                      fontSize: 13,
                      letterSpacing: "0.2em",
                    }}
                  >
                    {a.year}
                  </span>
                  <span style={{ fontFamily: "var(--f-display)", fontSize: "1.2rem" }}>
                    {a.title}
                  </span>
                  <span style={{ color: "var(--ink-mute)", fontSize: 13 }}>{a.what}</span>
                </li>
              ))}
            </ul>
          </GlassCard>
        </div>
      </section>

      <section>
        <div className="container">
          <SectionHeading eyebrow="Education" title={["Where I learned", "to see."]} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 18,
            }}
          >
            {EDUCATION.map((e) => (
              <GlassCard key={e.school} style={{ padding: 26 }}>
                <div
                  style={{
                    fontFamily: "var(--f-mono)",
                    color: "var(--ink-mute)",
                    fontSize: 12,
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  {e.period} · {e.location}
                </div>
                <h3
                  style={{
                    fontFamily: "var(--f-display)",
                    fontSize: "1.5rem",
                    letterSpacing: "-0.02em",
                    marginTop: 8,
                  }}
                >
                  {e.school}
                </h3>
                <p style={{ color: "var(--ink-soft)", marginTop: 6 }}>{e.degree}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <Principles />
      <ContactCTA />

      <style>{`
        @media (max-width: 960px) {
          .about-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
