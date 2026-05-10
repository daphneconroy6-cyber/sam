"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassButton } from "@/components/glass/GlassButton";
import { Icon } from "@/components/icons/Icon";
import { SITE } from "@/content/site";

export function ContactCTA() {
  return (
    <section>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <GlassCard
            variant="floating"
            style={{
              padding: "clamp(40px, 6vw, 80px)",
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              aria-hidden
              style={{
                position: "absolute",
                top: "-40%",
                left: "50%",
                transform: "translateX(-50%)",
                width: "90%",
                height: "90%",
                background:
                  "radial-gradient(closest-side, rgba(124,92,255,0.5), transparent 65%)",
                filter: "blur(40px)",
                pointerEvents: "none",
              }}
            />
            <span className="eyebrow">New collaborations</span>
            <h2
              className="ink-text"
              style={{
                fontSize: "clamp(2.4rem, 6vw, 5rem)",
                margin: "16px auto 20px",
                lineHeight: 1.02,
                letterSpacing: "-0.035em",
                maxWidth: 900,
              }}
            >
              Let's build something that{" "}
              <em className="grad-text" style={{ fontStyle: "italic" }}>
                catches light.
              </em>
            </h2>
            <p
              style={{
                maxWidth: 620,
                margin: "0 auto 30px",
                color: "var(--ink-soft)",
              }}
            >
              Taking on a small number of projects for {new Date().getFullYear() + 1}.
              Say hi — tell me about the surface you want to shape.
            </p>
            <div
              style={{
                display: "inline-flex",
                gap: 12,
                flexWrap: "wrap",
                justifyContent: "center",
              }}
            >
              <GlassButton
                href="/contact"
                variant="primary"
                iconRight={<Icon name="arrow-right" />}
              >
                Start a project
              </GlassButton>
              <GlassButton
                href={`mailto:${SITE.email}`}
                iconLeft={<Icon name="mail" />}
              >
                {SITE.email}
              </GlassButton>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
