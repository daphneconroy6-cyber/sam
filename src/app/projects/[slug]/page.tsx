import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassTag } from "@/components/glass/GlassTag";
import { GlassButton } from "@/components/glass/GlassButton";
import { AnimatedText } from "@/components/glass/AnimatedText";
import { Icon } from "@/components/icons/Icon";
import { PROJECTS, getProject } from "@/content/projects";
import { ContactCTA } from "@/components/sections/ContactCTA";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProject(params.slug);
  if (!p) return { title: "Project" };
  return {
    title: p.title,
    description: p.tagline,
    openGraph: { title: p.title, description: p.tagline },
  };
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const p = getProject(params.slug);
  if (!p) notFound();

  const idx = PROJECTS.findIndex((x) => x.slug === p.slug);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <>
      <section style={{ paddingTop: "calc(var(--nav-h) + 60px)" }}>
        <div className="container">
          <Link
            href="/projects"
            className="row"
            style={{ color: "var(--ink-mute)", gap: 8, marginBottom: 26 }}
          >
            <Icon name="arrow-right" size={14} style={{ transform: "rotate(180deg)" }} />
            All work
          </Link>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1.4fr 1fr",
              gap: 40,
              alignItems: "flex-end",
            }}
            className="detail-grid"
          >
            <div>
              <div
                style={{
                  display: "flex",
                  gap: 12,
                  flexWrap: "wrap",
                  alignItems: "center",
                  marginBottom: 22,
                }}
              >
                <GlassTag dot>{p.year}</GlassTag>
                <GlassTag>{p.client}</GlassTag>
                <GlassTag tone="cyan">{p.role}</GlassTag>
              </div>
              <AnimatedText
                as="h1"
                text={[p.hero.title]}
                className="ink-text"
              />
              <p
                style={{
                  marginTop: 20,
                  maxWidth: 640,
                  color: "var(--ink-soft)",
                  fontSize: "1.1rem",
                }}
              >
                {p.hero.subtitle}
              </p>
            </div>

            <GlassCard variant="floating" style={{ padding: 28 }}>
              <div className="stack" style={{ gap: 22 }}>
                <div>
                  <div className="eyebrow">Tech</div>
                  <div className="row" style={{ marginTop: 10 }}>
                    {p.stack.map((s) => (
                      <GlassTag key={s}>{s}</GlassTag>
                    ))}
                  </div>
                </div>

                <div className="hair" />

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: 14,
                  }}
                >
                  {p.metrics.map((m) => (
                    <div key={m.label}>
                      <div
                        className="grad-text"
                        style={{
                          fontFamily: "var(--f-display)",
                          fontSize: "2rem",
                          letterSpacing: "-0.03em",
                          lineHeight: 1,
                        }}
                      >
                        {m.value}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--f-mono)",
                          fontSize: 10,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "var(--ink-mute)",
                          marginTop: 6,
                        }}
                      >
                        {m.label}
                      </div>
                    </div>
                  ))}
                </div>

                {p.externalUrl && (
                  <GlassButton
                    href={p.externalUrl}
                    variant="primary"
                    iconRight={<Icon name="arrow-up-right" />}
                  >
                    Visit the product
                  </GlassButton>
                )}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <section style={{ paddingBlock: "clamp(60px, 7vw, 100px)" }}>
        <div className="container">
          <div
            style={{
              position: "relative",
              borderRadius: 30,
              overflow: "hidden",
              minHeight: 360,
              background: p.accent,
              boxShadow: "0 40px 100px -30px rgba(0,0,0,0.6)",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "radial-gradient(60% 50% at 50% 40%, rgba(255,255,255,0.25), transparent 60%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, rgba(4,6,20,0) 40%, rgba(4,6,20,0.7) 100%)",
              }}
            />
            <div
              style={{
                position: "relative",
                padding: "clamp(32px, 5vw, 80px)",
                minHeight: 360,
                display: "flex",
                flexDirection: "column",
                justifyContent: "flex-end",
                gap: 14,
              }}
            >
              <div
                style={{
                  fontFamily: "var(--f-mono)",
                  fontSize: 11,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.75)",
                }}
              >
                {p.client} · {p.year}
              </div>
              <h2
                style={{
                  fontFamily: "var(--f-display)",
                  fontSize: "clamp(2.4rem, 6vw, 5rem)",
                  color: "#fff",
                  letterSpacing: "-0.035em",
                  lineHeight: 1,
                  maxWidth: 820,
                }}
              >
                {p.title}
              </h2>
              <p style={{ color: "rgba(255,255,255,0.85)", maxWidth: 700 }}>
                {p.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 2fr",
              gap: 40,
            }}
            className="body-grid"
          >
            <div style={{ position: "sticky", top: 120, alignSelf: "start" }}>
              <div className="eyebrow">Case study</div>
              <h3
                className="ink-text"
                style={{
                  fontFamily: "var(--f-display)",
                  fontSize: "clamp(1.8rem, 2.5vw, 2.5rem)",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.1,
                  marginTop: 8,
                }}
              >
                {p.tagline}
              </h3>
            </div>

            <div className="stack" style={{ gap: 24 }}>
              {p.sections.map((s) => (
                <GlassCard key={s.heading} style={{ padding: 30 }}>
                  <div
                    style={{
                      fontFamily: "var(--f-mono)",
                      fontSize: 11,
                      letterSpacing: "0.22em",
                      textTransform: "uppercase",
                      color: "var(--ink-mute)",
                    }}
                  >
                    {s.heading}
                  </div>
                  <p
                    style={{
                      fontFamily: "var(--f-display)",
                      fontSize: "clamp(1.25rem, 1.6vw, 1.6rem)",
                      lineHeight: 1.35,
                      letterSpacing: "-0.01em",
                      marginTop: 14,
                      color: "var(--ink)",
                    }}
                  >
                    {s.body}
                  </p>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <Link href={`/projects/${next.slug}`}>
            <GlassCard
              variant="floating"
              style={{
                padding: "clamp(28px, 4vw, 50px)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: next.accent,
                  opacity: 0.25,
                  pointerEvents: "none",
                }}
              />
              <div
                style={{
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 24,
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <div className="eyebrow">Next case</div>
                  <h3
                    style={{
                      fontFamily: "var(--f-display)",
                      fontSize: "clamp(1.8rem, 3vw, 2.8rem)",
                      letterSpacing: "-0.03em",
                      lineHeight: 1.05,
                      marginTop: 8,
                    }}
                  >
                    {next.title} —{" "}
                    <span style={{ color: "var(--ink-mute)" }}>{next.client}</span>
                  </h3>
                </div>
                <span
                  className="btn btn-primary"
                  style={{ pointerEvents: "none" }}
                >
                  Continue <Icon name="arrow-right" size={16} />
                </span>
              </div>
            </GlassCard>
          </Link>
        </div>
      </section>

      <ContactCTA />

      <style>{`
        @media (max-width: 960px) {
          .detail-grid, .body-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
