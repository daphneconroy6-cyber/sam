"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassTag } from "@/components/glass/GlassTag";
import { SectionHeading } from "@/components/glass/SectionHeading";
import { Icon } from "@/components/icons/Icon";
import { PROJECTS } from "@/content/projects";
import { cn } from "@/lib/utils";
import styles from "./FeaturedWork.module.css";

const LAYOUT = [
  styles.span7,
  styles.span5,
  styles.span5,
  styles.span7,
  styles.span6,
  styles.span6,
];

export function FeaturedWork() {
  return (
    <section>
      <div className="container">
        <SectionHeading
          eyebrow="Selected Work"
          title={["Products that feel", "like weather."]}
          subtitle="Six recent collaborations where I led design, engineering, or both. Each one shipped, and each one taught me something about light."
        />

        <div className={styles.grid}>
          {PROJECTS.slice(0, 6).map((p, i) => (
            <motion.div
              key={p.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: i * 0.06, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={LAYOUT[i % LAYOUT.length]}
            >
              <Link href={`/projects/${p.slug}`}>
                <GlassCard
                  variant="strong"
                  className={cn(styles.card)}
                  style={{
                    ["--card-accent" as any]: p.accent,
                    ["--orb-color" as any]:
                      p.accent.match(/#(?:[0-9a-f]{3,6})/i)?.[0] ?? "#7c5cff",
                  }}
                >
                  <div className={styles.orb} aria-hidden />
                  <div className={styles.cardHead}>
                    <span>
                      {String(i + 1).padStart(2, "0")} · {p.client}
                    </span>
                    <span>{p.year}</span>
                  </div>

                  <h3 className={styles.title}>{p.title}</h3>
                  <p className={styles.tagline}>{p.tagline}</p>

                  <div className={styles.chiprow}>
                    {p.tags.slice(0, 4).map((t) => (
                      <GlassTag key={t}>{t}</GlassTag>
                    ))}
                  </div>

                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginTop: 22,
                      color: "var(--ink-soft)",
                      fontSize: 13,
                    }}
                  >
                    Read the case study
                    <Icon name="arrow-up-right" size={16} />
                  </div>
                </GlassCard>
              </Link>
            </motion.div>
          ))}
        </div>

        <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}>
          <Link
            href="/projects"
            className="btn btn-ghost"
            style={{ backdropFilter: "var(--blur-m)" }}
          >
            View the full archive <Icon name="arrow-right" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
