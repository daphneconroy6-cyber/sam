import { Metadata } from "next";
import Link from "next/link";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassTag } from "@/components/glass/GlassTag";
import { AnimatedText } from "@/components/glass/AnimatedText";
import { Icon } from "@/components/icons/Icon";
import { PROJECTS } from "@/content/projects";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected and archived projects — product, design, motion.",
};

export default function ProjectsPage() {
  return (
    <>
      <section style={{ paddingTop: "calc(var(--nav-h) + 80px)" }}>
        <div className="container">
          <span className="eyebrow">Archive · {PROJECTS.length} projects</span>
          <AnimatedText
            as="h1"
            text={["Every surface", "has a story."]}
            className="ink-text"
          />
          <p style={{ marginTop: 18, maxWidth: 620, color: "var(--ink-soft)" }}>
            A living archive of work across product, design system, and motion.
            Most projects listed here shipped to production; a few are still
            under wraps. Tap any card to read the full case study.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 20 }}>
        <div className="container">
          <div className="stack" style={{ gap: 20 }}>
            {PROJECTS.map((p, i) => (
              <Link key={p.slug} href={`/projects/${p.slug}`}>
                <GlassCard
                  variant="strong"
                  style={{
                    padding: 28,
                    display: "grid",
                    gridTemplateColumns: "80px 1fr auto",
                    gap: 24,
                    alignItems: "center",
                    transition: "transform 0.5s var(--ease-liquid)",
                  }}
                >
                  <span
                    className="grad-text"
                    style={{
                      fontFamily: "var(--f-display)",
                      fontSize: "clamp(32px, 3vw, 44px)",
                      letterSpacing: "-0.03em",
                    }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    <div
                      style={{
                        display: "flex",
                        gap: 12,
                        alignItems: "center",
                        color: "var(--ink-mute)",
                        fontSize: 12,
                        fontFamily: "var(--f-mono)",
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                      }}
                    >
                      <span>{p.client}</span>
                      <span>·</span>
                      <span>{p.year}</span>
                      <span>·</span>
                      <span>{p.role}</span>
                    </div>
                    <h2
                      style={{
                        fontFamily: "var(--f-display)",
                        fontSize: "clamp(28px, 3.4vw, 48px)",
                        letterSpacing: "-0.03em",
                        lineHeight: 1.05,
                      }}
                    >
                      {p.title}
                    </h2>
                    <p style={{ color: "var(--ink-soft)", maxWidth: 720 }}>
                      {p.tagline}
                    </p>
                    <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
                      {p.tags.map((t) => (
                        <GlassTag key={t}>{t}</GlassTag>
                      ))}
                    </div>
                  </div>

                  <span
                    style={{
                      width: 56,
                      height: 56,
                      display: "grid",
                      placeItems: "center",
                      borderRadius: "50%",
                      background: p.accent,
                      color: "#04061a",
                      boxShadow: "0 18px 36px -16px rgba(0,0,0,0.6)",
                    }}
                  >
                    <Icon name="arrow-up-right" size={20} />
                  </span>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
