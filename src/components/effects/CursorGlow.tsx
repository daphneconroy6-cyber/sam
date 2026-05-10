"use client";

import { useEffect, useRef } from "react";

/**
 * CursorGlow — a soft radial light that follows the pointer,
 * adding a liquid-glass reactive glow to the whole page.
 * Disables itself on coarse-pointer devices.
 */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const isCoarse =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    if (isCoarse) return;

    let rafId = 0;
    let tx = 0;
    let ty = 0;
    let x = 0;
    let y = 0;

    function onMove(e: MouseEvent) {
      tx = e.clientX;
      ty = e.clientY;
      if (!rafId) rafId = requestAnimationFrame(tick);
    }

    function tick() {
      x += (tx - x) * 0.12;
      y += (ty - y) * 0.12;
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      }
      if (Math.abs(tx - x) > 0.5 || Math.abs(ty - y) > 0.5) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    }

    window.addEventListener("mousemove", onMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: 600,
        height: 600,
        pointerEvents: "none",
        zIndex: 1,
        background:
          "radial-gradient(circle, rgba(124,92,255,0.18), rgba(0,229,255,0.08) 30%, transparent 60%)",
        filter: "blur(40px)",
        mixBlendMode: "screen",
        willChange: "transform",
      }}
    />
  );
}
