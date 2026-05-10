import Link from "next/link";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassButton } from "@/components/glass/GlassButton";
import { AnimatedText } from "@/components/glass/AnimatedText";
import { Icon } from "@/components/icons/Icon";

export default function NotFound() {
  return (
    <section
      style={{
        minHeight: "80vh",
        display: "grid",
        placeItems: "center",
        paddingTop: "calc(var(--nav-h) + 80px)",
      }}
    >
      <div className="container" style={{ textAlign: "center" }}>
        <GlassCard
          variant="floating"
          style={{
            padding: "clamp(40px, 6vw, 80px)",
            maxWidth: 680,
            margin: "0 auto",
          }}
        >
          <span
            className="grad-text"
            style={{
              fontFamily: "var(--f-display)",
              fontSize: "clamp(5rem, 12vw, 10rem)",
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            404
          </span>
          <AnimatedText
            as="h2"
            text={["This page", "lost its reflection."]}
            className="ink-text"
          />
          <p
            style={{
              marginTop: 16,
              color: "var(--ink-soft)",
              maxWidth: 420,
              marginInline: "auto",
            }}
          >
            The URL you followed doesn't exist, or it moved to a different
            surface. Let's get you back somewhere interesting.
          </p>
          <div
            style={{
              marginTop: 28,
              display: "inline-flex",
              gap: 12,
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            <Link href="/" className="btn btn-primary">
              <Icon name="arrow-right" size={16} style={{ transform: "rotate(180deg)" }} />
              Home
            </Link>
            <GlassButton href="/projects">
              See the work <Icon name="arrow-right" size={16} />
            </GlassButton>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}
