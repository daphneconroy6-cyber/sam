"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 2,
        transformOrigin: "0% 50%",
        scaleX,
        background:
          "linear-gradient(90deg, #7c5cff 0%, #00e5ff 50%, #ff5cad 100%)",
        boxShadow: "0 0 18px rgba(124,92,255,0.6)",
        zIndex: 50,
      }}
    />
  );
}
