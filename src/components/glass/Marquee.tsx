"use client";

import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./Marquee.module.css";

interface MarqueeProps {
  children: ReactNode;
  speed?: number; // seconds
  reverse?: boolean;
  className?: string;
  pauseOnHover?: boolean;
  gap?: number;
}

export function Marquee({
  children,
  speed = 40,
  reverse,
  className,
  pauseOnHover = true,
  gap = 48,
}: MarqueeProps) {
  return (
    <div
      className={cn(styles.wrap, pauseOnHover && styles.pauseOnHover, className)}
      style={{ ["--mq-gap" as any]: `${gap}px`, ["--mq-speed" as any]: `${speed}s` }}
    >
      <div
        className={cn(styles.track, reverse && styles.reverse)}
        style={{ gap: `var(--mq-gap)` }}
      >
        <div className={styles.group} style={{ gap: `var(--mq-gap)` }}>
          {children}
        </div>
        <div className={styles.group} aria-hidden style={{ gap: `var(--mq-gap)` }}>
          {children}
        </div>
      </div>
    </div>
  );
}
