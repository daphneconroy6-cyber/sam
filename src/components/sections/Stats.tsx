"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/glass/GlassCard";
import { STATS } from "@/content/site";

export function Stats() {
  return (
    <section style={{ paddingBlock: "clamp(20px, 3vw, 40px)" }}>
      <div className="container">
        <GlassCard
          variant="floating"
          style={{
            padding: "clamp(22px, 3vw, 36px)",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: 24,
          }}
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                borderLeft: i === 0 ? "none" : "1px solid rgba(255,255,255,0.08)",
                paddingLeft: i === 0 ? 0 : 20,
              }}
            >
              <span
                className="grad-text"
                style={{
                  fontFamily: "var(--f-display)",
                  fontSize: "clamp(36px, 4vw, 56px)",
                  lineHeight: 1,
                  letterSpacing: "-0.03em",
                }}
              >
                {s.value}
              </span>
              <span
                style={{
                  fontFamily: "var(--f-mono)",
                  fontSize: 11,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: "var(--ink-mute)",
                }}
              >
                {s.label}
              </span>
            </motion.div>
          ))}
        </GlassCard>
      </div>
    </section>
  );
}
