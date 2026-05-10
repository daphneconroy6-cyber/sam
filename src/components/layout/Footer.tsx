import Link from "next/link";
import { GlassCard } from "@/components/glass/GlassCard";
import { SOCIALS } from "@/content/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ position: "relative", paddingBlock: "clamp(60px, 8vw, 110px)" }}>
      <div className="container">
        <GlassCard variant="floating" style={{ padding: "clamp(28px, 4vw, 56px)" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 32,
              alignItems: "start",
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: "var(--f-display)",
                  fontSize: "clamp(28px, 3.2vw, 48px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.03em",
                }}
              >
                <span className="ink-text">Craft that feels</span>
                <br />
                <span className="grad-text">like light.</span>
              </div>
              <p
                style={{
                  marginTop: 18,
                  color: "var(--ink-mute)",
                  maxWidth: 340,
                  fontSize: 14,
                }}
              >
                Designed, engineered, and assembled in the Liquid Glass studio.
                Built by Sam, 2020 — {year}.
              </p>
            </div>

            <FooterCol
              title="Explore"
              links={[
                { href: "/", label: "Home" },
                { href: "/about", label: "About" },
                { href: "/projects", label: "Work" },
                { href: "/experience", label: "Experience" },
              ]}
            />
            <FooterCol
              title="More"
              links={[
                { href: "/skills", label: "Skills" },
                { href: "/blog", label: "Journal" },
                { href: "/contact", label: "Contact" },
              ]}
            />
            <FooterCol
              title="Elsewhere"
              links={SOCIALS.map((s) => ({
                href: s.href,
                label: s.label,
                external: true,
              }))}
            />
          </div>

          <div
            className="hair"
            style={{ marginBlock: 36, opacity: 0.6 }}
            aria-hidden
          />

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              justifyContent: "space-between",
              alignItems: "center",
              color: "var(--ink-mute)",
              fontSize: 13,
              fontFamily: "var(--f-mono)",
              letterSpacing: "0.04em",
            }}
          >
            <span>© {year} SAM STUDIO — ALL REFLECTIONS RESERVED</span>
            <span>
              <span className="chip" style={{ padding: "6px 10px" }}>
                <span className="dot" aria-hidden />
                Available for new work
              </span>
            </span>
          </div>
        </GlassCard>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  links,
}: {
  title: string;
  links: Array<{ href: string; label: string; external?: boolean }>;
}) {
  return (
    <div>
      <div
        style={{
          fontFamily: "var(--f-mono)",
          fontSize: 11,
          letterSpacing: "0.22em",
          textTransform: "uppercase",
          color: "var(--ink-mute)",
          marginBottom: 14,
        }}
      >
        {title}
      </div>
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        {links.map((l) =>
          l.external ? (
            <li key={l.label}>
              <a
                href={l.href}
                target="_blank"
                rel="noreferrer"
                style={{ color: "var(--ink-soft)" }}
              >
                {l.label} ↗
              </a>
            </li>
          ) : (
            <li key={l.label}>
              <Link href={l.href} style={{ color: "var(--ink-soft)" }}>
                {l.label}
              </Link>
            </li>
          )
        )}
      </ul>
    </div>
  );
}
