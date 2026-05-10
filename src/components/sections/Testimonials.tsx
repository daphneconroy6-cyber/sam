"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/glass/GlassCard";
import { SectionHeading } from "@/components/glass/SectionHeading";
import { Icon } from "@/components/icons/Icon";
import { TESTIMONIALS } from "@/content/testimonials";

export function Testimonials() {
  return (
    <section>
      <div className="container">
        <SectionHeading
          eyebrow="Kind words"
          title={["What they", "said."]}
          subtitle="Collaborators, clients, and operators who shipped alongside me."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 22,
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassCard
                variant={i % 2 === 0 ? "default" : "strong"}
                style={{
                  padding: 28,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <span
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    display: "inline-flex",
                  }}
                >
                  <Icon name="quote" size={26} />
                </span>
                <p
                  style={{
                    fontFamily: "var(--f-display)",
                    fontSize: "1.35rem",
                    lineHeight: 1.35,
                    letterSpacing: "-0.02em",
                    color: "var(--ink)",
                  }}
                >
                  “{t.quote}”
                </p>
                <div
                  style={{
                    marginTop: "auto",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span
                    aria-hidden
                    style={{
                      width: 38,
                      height: 38,
                      borderRadius: "50%",
                      background:
                        "conic-gradient(from 120deg, #7c5cff, #00e5ff, #ff5cad, #7c5cff)",
                      boxShadow: "inset 0 0 0 2px rgba(0,0,0,0.4)",
                    }}
                  />
                  <div>
                    <div style={{ fontWeight: 500 }}>{t.name}</div>
                    <div
                      style={{
                        color: "var(--ink-mute)",
                        fontSize: 12,
                        fontFamily: "var(--f-mono)",
                        letterSpacing: "0.1em",
                      }}
                    >
                      {t.role} · {t.company}
                    </div>
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
