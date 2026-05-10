import { Metadata } from "next";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassTag } from "@/components/glass/GlassTag";
import { AnimatedText } from "@/components/glass/AnimatedText";
import { Icon } from "@/components/icons/Icon";
import { SITE, SOCIALS } from "@/content/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a collaboration — product design, interface engineering, design systems.",
};

export default function ContactPage() {
  return (
    <section style={{ paddingTop: "calc(var(--nav-h) + 80px)", paddingBottom: 80 }}>
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.1fr",
            gap: 32,
            alignItems: "stretch",
          }}
          className="contact-grid"
        >
          <GlassCard variant="strong" style={{ padding: "clamp(28px, 4vw, 48px)" }}>
            <div className="stack" style={{ gap: 22 }}>
              <div>
                <span className="eyebrow">Contact</span>
                <AnimatedText
                  as="h1"
                  text={["Tell me about", "the surface you", "want to shape."]}
                  className="ink-text"
                />
              </div>
              <p style={{ color: "var(--ink-soft)", maxWidth: 420 }}>
                I'm taking on a small number of projects for{" "}
                {new Date().getFullYear() + 1}. The best briefs usually arrive
                as a paragraph, a screenshot, and a question. Send all three.
              </p>

              <div className="stack" style={{ gap: 10 }}>
                <a
                  href={`mailto:${SITE.email}`}
                  className="row"
                  style={{ gap: 10 }}
                >
                  <Icon name="mail" size={16} /> {SITE.email}
                </a>
                <div className="row" style={{ gap: 10, color: "var(--ink-soft)" }}>
                  <Icon name="phone" size={16} /> {SITE.phone}
                </div>
                <div className="row" style={{ gap: 10, color: "var(--ink-soft)" }}>
                  <Icon name="pin" size={16} /> {SITE.city}
                </div>
              </div>

              <div className="hair" />

              <div>
                <span className="eyebrow">Elsewhere</span>
                <div className="row" style={{ marginTop: 12 }}>
                  {SOCIALS.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <GlassTag>
                        <Icon name={s.icon} size={14} />
                        {s.label}
                      </GlassTag>
                    </a>
                  ))}
                </div>
              </div>

              <div className="hair" />

              <div className="row" style={{ gap: 10 }}>
                <GlassTag dot>Response &lt; 24h</GlassTag>
                <GlassTag tone="cyan">EU / AMER friendly</GlassTag>
              </div>
            </div>
          </GlassCard>

          <ContactForm />
        </div>

        <style>{`
          @media (max-width: 960px) {
            .contact-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  );
}
