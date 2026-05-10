import { Metadata } from "next";
import { GlassCard } from "@/components/glass/GlassCard";
import { AnimatedText } from "@/components/glass/AnimatedText";
import { SKILL_GROUPS } from "@/content/skills";
import { Principles } from "@/components/sections/Principles";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Skills",
  description: "A transparent map of what I do well, and how well.",
};

export default function SkillsPage() {
  return (
    <>
      <section style={{ paddingTop: "calc(var(--nav-h) + 80px)" }}>
        <div className="container">
          <span className="eyebrow">Skill Index</span>
          <AnimatedText
            as="h1"
            text={["What I do,", "and how well."]}
            className="ink-text"
          />
          <p style={{ marginTop: 18, maxWidth: 640, color: "var(--ink-soft)" }}>
            An honest map of my tools and strengths. The bars are calibrated
            against industry peers I respect — not self-reported five-stars.
          </p>
        </div>
      </section>

      <section>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 22,
            }}
          >
            {SKILL_GROUPS.map((g) => (
              <GlassCard key={g.title} variant="strong" style={{ padding: 28 }}>
                <div className="eyebrow">{g.title}</div>
                <div
                  className="stack"
                  style={{ gap: 18, marginTop: 22 }}
                >
                  {g.items.map((s) => (
                    <div key={s.name} className="stack" style={{ gap: 8 }}>
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <span style={{ fontWeight: 500 }}>{s.name}</span>
                        <span
                          style={{
                            fontFamily: "var(--f-mono)",
                            color: "var(--ink-mute)",
                            fontSize: 12,
                          }}
                        >
                          {s.level}
                        </span>
                      </div>
                      <div
                        style={{
                          height: 6,
                          borderRadius: 999,
                          background: "rgba(255,255,255,0.06)",
                          border: "1px solid rgba(255,255,255,0.06)",
                          overflow: "hidden",
                          position: "relative",
                        }}
                      >
                        <div
                          style={{
                            width: `${s.level}%`,
                            height: "100%",
                            background:
                              "linear-gradient(90deg, #7c5cff, #00e5ff 60%, #ff5cad)",
                            boxShadow: "0 0 18px rgba(124,92,255,0.6)",
                            borderRadius: 999,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      <Principles />
      <ContactCTA />
    </>
  );
}
