"use client";

import { motion } from "framer-motion";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassButton } from "@/components/glass/GlassButton";
import { GlassTag } from "@/components/glass/GlassTag";
import { AnimatedText } from "@/components/glass/AnimatedText";
import { Icon } from "@/components/icons/Icon";
import { SITE } from "@/content/site";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.wrap}>
      <div className="container">
        <div className={styles.grid}>
          {/* LEFT — title */}
          <div className={styles.titleRow}>
            <div className={styles.meta}>
              <GlassTag dot>Available · Q1 2026</GlassTag>
              <GlassTag tone="cyan">
                <Icon name="pin" size={14} /> {SITE.city}
              </GlassTag>
            </div>

            <h1 className={styles.title}>
              <AnimatedText
                as="span"
                text={["Design engineered"]}
                className="ink-text"
              />
              <AnimatedText
                as="span"
                text={["in liquid glass."]}
                className={styles.it}
                delay={0.12}
              />
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              style={{
                maxWidth: 560,
                color: "var(--ink-soft)",
                fontSize: "1.05rem",
              }}
            >
              I'm <strong style={{ color: "var(--ink)" }}>{SITE.name}</strong> — a
              product engineer and interface designer. I build cinematic,
              glass-native products where motion, depth, and typography feel
              like weather.
            </motion.p>

            <motion.div
              className={styles.ctas}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <GlassButton
                href="/projects"
                variant="primary"
                iconRight={<Icon name="arrow-right" />}
              >
                See the work
              </GlassButton>
              <GlassButton href="/contact" iconRight={<Icon name="arrow-up-right" />}>
                Start a project
              </GlassButton>
            </motion.div>

            <motion.div
              className={styles.scrollHint}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.1, duration: 1 }}
            >
              <span className={styles.line} />
              Scroll to enter the studio
              <Icon name="arrow-down" size={14} />
            </motion.div>
          </div>

          {/* RIGHT — floating glass cards */}
          <div className={styles.visual} aria-hidden>
            <FloatingCardA />
            <FloatingCardB />
            <FloatingCardC />
          </div>
        </div>
      </div>
    </section>
  );
}

function FloatingCardA() {
  return (
    <GlassCard variant="floating" className={styles.card + " " + styles.cardA}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <GlassTag>Now Playing</GlassTag>
        <span
          style={{
            fontFamily: "var(--f-mono)",
            fontSize: 11,
            color: "var(--ink-mute)",
          }}
        >
          01 · 2026
        </span>
      </div>
      <div className={styles.bigNumber}>Halcyon</div>
      <p style={{ fontSize: 13, color: "var(--ink-soft)" }}>
        Spatial OS for creative teams. Glass, gestures, weather.
      </p>
      <Sparkline />
    </GlassCard>
  );
}

function FloatingCardB() {
  return (
    <GlassCard variant="strong" className={styles.card + " " + styles.cardB}>
      <div
        className={styles.statusBar + " glass-soft"}
        style={{ alignSelf: "flex-start" }}
      >
        <span className={styles.avatar} />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 13, fontWeight: 500 }}>Sam · online</span>
          <span style={{ fontSize: 11, color: "var(--ink-mute)" }}>
            shipping v3.2.0
          </span>
        </div>
      </div>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <GlassTag tone="violet">Design systems</GlassTag>
        <GlassTag tone="cyan">Next.js</GlassTag>
        <GlassTag tone="magenta">Motion</GlassTag>
        <GlassTag tone="lime">Research</GlassTag>
      </div>

      <div
        style={{
          marginTop: 6,
          color: "var(--ink-soft)",
          fontSize: 13,
        }}
      >
        “The work is honest, quiet, and <em>alive</em>.”
      </div>
    </GlassCard>
  );
}

function FloatingCardC() {
  return (
    <GlassCard
      className={styles.card + " " + styles.cardC}
      variant="default"
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <GlassTag>Metric</GlassTag>
        <span
          style={{
            fontFamily: "var(--f-mono)",
            fontSize: 11,
            color: "var(--ink-mute)",
          }}
        >
          p99
        </span>
      </div>
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 8,
        }}
      >
        <span
          className={styles.bigNumber}
          style={{ fontSize: "clamp(36px, 4vw, 56px)" }}
        >
          11
        </span>
        <span style={{ color: "var(--ink-mute)" }}>ms / frame</span>
      </div>
      <div
        style={{
          display: "flex",
          gap: 6,
          alignItems: "center",
          color: "#9bffad",
          fontFamily: "var(--f-mono)",
          fontSize: 12,
        }}
      >
        <Icon name="arrow-up-right" size={14} /> −74% vs baseline
      </div>
    </GlassCard>
  );
}

function Sparkline() {
  // A decorative spark/wave path
  return (
    <svg
      className={styles.sparkline}
      viewBox="0 0 300 60"
      preserveAspectRatio="none"
      aria-hidden
    >
      <defs>
        <linearGradient id="spark" x1="0" x2="1">
          <stop offset="0" stopColor="#7c5cff" />
          <stop offset="0.5" stopColor="#00e5ff" />
          <stop offset="1" stopColor="#ff5cad" />
        </linearGradient>
        <linearGradient id="sparkFill" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="rgba(124,92,255,0.35)" />
          <stop offset="1" stopColor="rgba(124,92,255,0)" />
        </linearGradient>
      </defs>
      <path
        d="M0 40 C 30 20, 50 48, 80 30 S 140 10, 170 28 S 240 46, 300 18"
        stroke="url(#spark)"
        strokeWidth="2"
        fill="none"
      />
      <path
        d="M0 40 C 30 20, 50 48, 80 30 S 140 10, 170 28 S 240 46, 300 18 L300 60 L0 60 Z"
        fill="url(#sparkFill)"
        opacity=".6"
      />
    </svg>
  );
}
