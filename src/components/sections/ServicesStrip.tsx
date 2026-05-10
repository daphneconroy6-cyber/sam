"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/glass/GlassCard";
import { SectionHeading } from "@/components/glass/SectionHeading";
import { Icon, IconName } from "@/components/icons/Icon";
import { SERVICES } from "@/content/site";

export function ServicesStrip() {
  return (
    <section>
      <div className="container">
        <SectionHeading
          eyebrow="What I do"
          title={["Four disciplines,", "one surface."]}
          subtitle="I work at the seam where design and engineering meet — where a token can become a feeling, and a feeling can ship."
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 22,
          }}
        >
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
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
                  aria-hidden
                  style={{
                    width: 52,
                    height: 52,
                    display: "grid",
                    placeItems: "center",
                    borderRadius: 16,
                    background: "linear-gradient(135deg, rgba(124,92,255,0.2), rgba(0,229,255,0.18))",
                    border: "1px solid var(--glass-stroke-soft)",
                    color: "#fff",
                  }}
                >
                  <Icon name={s.icon as IconName} size={22} />
                </div>
                <h3 style={{ fontSize: 20, fontWeight: 600 }}>{s.title}</h3>
                <p style={{ color: "var(--ink-soft)", fontSize: 14 }}>{s.desc}</p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
