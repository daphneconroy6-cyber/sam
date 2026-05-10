"use client";

import styles from "./AuroraBackground.module.css";

/**
 * AuroraBackground — the ambient liquid-glass atmosphere.
 * Multiple animated radial gradients blurred into a dreamy aurora,
 * layered behind a fine grid and noise film. Fixed to the viewport.
 */
export function AuroraBackground() {
  return (
    <div className={styles.root} aria-hidden>
      <div className={styles.gradient} />
      <div className={styles.blob + " " + styles.b1} />
      <div className={styles.blob + " " + styles.b2} />
      <div className={styles.blob + " " + styles.b3} />
      <div className={styles.blob + " " + styles.b4} />
      <div className={styles.grid} />
      <div className={styles.vignette} />
    </div>
  );
}
