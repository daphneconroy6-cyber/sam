import { Metadata } from "next";
import Link from "next/link";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassTag } from "@/components/glass/GlassTag";
import { AnimatedText } from "@/components/glass/AnimatedText";
import { Icon } from "@/components/icons/Icon";
import { POSTS } from "@/content/blog";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Journal",
  description:
    "Field notes on Liquid Glass, motion, systems, and the discipline of shipping.",
};

export default function BlogPage() {
  const [first, ...rest] = POSTS;
  return (
    <>
      <section style={{ paddingTop: "calc(var(--nav-h) + 80px)" }}>
        <div className="container">
          <span className="eyebrow">Journal</span>
          <AnimatedText
            as="h1"
            text={["Field notes from", "the studio."]}
            className="ink-text"
          />
          <p style={{ marginTop: 18, maxWidth: 640, color: "var(--ink-soft)" }}>
            Short essays and long letters on Liquid Glass, motion grammar, and
            the strange discipline of shipping in public.
          </p>
        </div>
      </section>

      <section style={{ paddingTop: 20 }}>
        <div className="container">
          <Link href={`/blog/${first.slug}`}>
            <GlassCard
              variant="floating"
              style={{
                padding: "clamp(28px, 4vw, 60px)",
                display: "grid",
                gridTemplateColumns: "1.4fr 1fr",
                gap: 24,
                alignItems: "end",
              }}
              className="blog-hero"
            >
              <div>
                <GlassTag dot>Featured essay</GlassTag>
                <h2
                  className="ink-text"
                  style={{
                    fontFamily: "var(--f-display)",
                    fontSize: "clamp(2.2rem, 4.5vw, 4rem)",
                    letterSpacing: "-0.035em",
                    lineHeight: 1.02,
                    marginTop: 14,
                    maxWidth: 680,
                  }}
                >
                  {first.title}
                </h2>
                <p
                  style={{
                    maxWidth: 620,
                    color: "var(--ink-soft)",
                    marginTop: 14,
                  }}
                >
                  {first.excerpt}
                </p>
                <div
                  className="row"
                  style={{ color: "var(--ink-mute)", fontSize: 13, marginTop: 18 }}
                >
                  <span>{formatDate(first.date)}</span>
                  <span>·</span>
                  <span>{first.readingTime}</span>
                </div>
              </div>
              <div
                className="row"
                style={{ justifyContent: "flex-end", gap: 12 }}
              >
                <span className="btn btn-primary" style={{ pointerEvents: "none" }}>
                  Read <Icon name="arrow-right" size={16} />
                </span>
              </div>
            </GlassCard>
          </Link>
        </div>
      </section>

      <section>
        <div className="container">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
              gap: 18,
            }}
          >
            {rest.map((p) => (
              <Link key={p.slug} href={`/blog/${p.slug}`}>
                <GlassCard
                  style={{
                    padding: 26,
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: 8,
                    }}
                  >
                    {p.tags.map((t) => (
                      <GlassTag key={t}>{t}</GlassTag>
                    ))}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--f-display)",
                      fontSize: "1.6rem",
                      letterSpacing: "-0.02em",
                      lineHeight: 1.1,
                    }}
                  >
                    {p.title}
                  </h3>
                  <p style={{ color: "var(--ink-soft)", fontSize: 14 }}>
                    {p.excerpt}
                  </p>
                  <div
                    className="row"
                    style={{
                      color: "var(--ink-mute)",
                      fontSize: 12,
                      fontFamily: "var(--f-mono)",
                      letterSpacing: "0.1em",
                      marginTop: "auto",
                    }}
                  >
                    <span>{formatDate(p.date)}</span>
                    <span>·</span>
                    <span>{p.readingTime}</span>
                  </div>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />

      <style>{`
        @media (max-width: 960px) {
          .blog-hero { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </>
  );
}
