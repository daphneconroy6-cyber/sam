"use client";

import { Marquee } from "@/components/glass/Marquee";
import { Icon } from "@/components/icons/Icon";

const WORDS = [
  "Liquid Glass",
  "Spatial Product",
  "Motion Grammar",
  "Design Systems",
  "Next.js",
  "Typography",
  "Interaction",
  "Shipping in public",
  "Weather as UI",
  "Depth, not decoration",
];

export function MarqueeStrip() {
  return (
    <section style={{ paddingBlock: "clamp(40px, 6vw, 80px)" }}>
      <Marquee speed={60} gap={56}>
        {WORDS.map((w) => (
          <span
            key={w}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 18,
              fontFamily: "var(--f-display)",
              fontSize: "clamp(28px, 5vw, 72px)",
              letterSpacing: "-0.03em",
              color: "rgba(255,255,255,0.82)",
            }}
          >
            {w}
            <span
              style={{
                display: "inline-grid",
                placeItems: "center",
                width: 40,
                height: 40,
                borderRadius: "50%",
                background:
                  "conic-gradient(from 180deg, #7c5cff, #00e5ff, #ff5cad, #7c5cff)",
                color: "#fff",
                boxShadow: "0 0 24px rgba(124,92,255,0.5)",
              }}
            >
              <Icon name="sparkle" size={20} />
            </span>
          </span>
        ))}
      </Marquee>
    </section>
  );
}
