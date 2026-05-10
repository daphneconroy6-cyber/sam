import { Metadata } from "next";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassTag } from "@/components/glass/GlassTag";
import { AnimatedText } from "@/components/glass/AnimatedText";
import { Icon } from "@/components/icons/Icon";
import { EXPERIENCE } from "@/content/experience";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Experience",
  description: "Roles, companies, and outcomes — a professional timeline.",
};

export default function ExperiencePage() {
  return (
    <>
      <section style={{ paddingTop: "calc(var(--nav-h) + 80px)" }}>
        <div className="container">
          <span className="eyebrow">Experience · 2018 — Today</span>
          <AnimatedText
            as="h1"
            text={["Seven years of", "shipping surfaces."]}
            className="ink-text"
          />
          <p style={{ marginTop: 18, maxWidth: 640, color: "var(--ink-soft)" }}>
            A chronology of the roles, studios, and companies that shaped how I
            work. Every entry comes with outcomes — the things I'm most proud of
            shipping.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div
            style={{
              position: "relative",
              display: "grid",
              gridTemplateColumns: "220px 1fr",
              gap: 40,
            }}
            className="exp-grid"
          >
            <div style={{ position: "sticky", top: 120, alignSelf: "start" }}>
              <div
                style={{
                  fontFamily: "var(--f-mono)",
                  fontSize: 11,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--ink-mute)",
                }}
              >
                Timeline
              </div>
              <h3
                className="grad-text"
                style={{
                  fontFamily: "var(--f-display)",
                  fontSize: "clamp(2.4rem, 3vw, 3.2rem)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  marginTop: 10,
                }}
              >
                2025
                <br />
                — 2018
              </h3>
            </div>

            <div className="stack" style={{ gap: 20 }}>
              {EXPERIENCE.map((r) => (
                <GlassCard
                  key={r.company}
                  variant="strong"
                  style={{ padding: 30 }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 10,
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        gap: 10,
                        alignItems: "center",
                        flexWrap: "wrap",
                      }}
                    >
                      <GlassTag dot>{r.period}</GlassTag>
                      <GlassTag>{r.location}</GlassTag>
                    </div>
                    {r.link && (
                      <a
                        href={r.link}
                        target="_blank"
                        rel="noreferrer"
                        className="row"
                        style={{ color: "var(--ink-mute)", gap: 6, fontSize: 13 }}
                      >
                        Visit <Icon name="arrow-up-right" size={14} />
                      </a>
                    )}
                  </div>

                  <h2
                    style={{
                      fontFamily: "var(--f-display)",
                      fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
                      letterSpacing: "-0.03em",
                      lineHeight: 1.05,
                      marginTop: 18,
                    }}
                  >
                    {r.title}
                    <span style={{ color: "var(--ink-mute)" }}> · {r.company}</span>
                  </h2>

                  <p style={{ color: "var(--ink-soft)", marginTop: 10, maxWidth: 720 }}>
                    {r.summary}
                  </p>

                  <ul
                    style={{
                      marginTop: 18,
                      padding: 0,
                      listStyle: "none",
                      display: "grid",
                      gap: 10,
                    }}
                  >
                    {r.highlights.map((h) => (
                      <li
                        key={h}
                        style={{
                          display: "grid",
                          gridTemplateColumns: "24px 1fr",
                          gap: 12,
                          alignItems: "start",
                          color: "var(--ink)",
                        }}
                      >
                        <span
                          style={{
                            color: "var(--accent-2)",
                            marginTop: 3,
                          }}
                        >
                          <Icon name="check" size={16} />
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactCTA />

      <style>{`
        @media (max-width: 960px) {
          .exp-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
