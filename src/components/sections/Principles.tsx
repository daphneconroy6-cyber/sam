"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/glass/GlassCard";
import { SectionHeading } from "@/components/glass/SectionHeading";
import { PRINCIPLES } from "@/content/skills";

export function Principles() {
  return (
    <section>
      <div className="container">
        <SectionHeading
          eyebrow="Working beliefs"
          title={["A handful of", "principles."]}
          subtitle="These are the sentences I re-read before every review. They haven't failed me yet."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: 18,
          }}
        >
          {PRINCIPLES.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassCard
                variant="soft"
                style={{
                  padding: 24,
                  borderRadius: 22,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--f-mono)",
                    fontSize: 11,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "var(--ink-mute)",
                  }}
                >
                  · 0{i + 1}
                </span>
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
                <p style={{ fontSize: 14, color: "var(--ink-soft)" }}>{p.body}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
