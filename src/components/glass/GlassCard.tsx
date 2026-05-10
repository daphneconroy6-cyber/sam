"use client";

import { CSSProperties, HTMLAttributes, useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "default" | "strong" | "soft" | "floating";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: Variant;
  interactive?: boolean;
  as?: "div" | "article" | "section" | "aside";
}

/**
 * GlassCard — the core Liquid Glass plate.
 * Tracks cursor position via --mx / --my so the `::after` sheen follows the pointer.
 */
export function GlassCard({
  variant = "default",
  interactive = true,
  className,
  children,
  as: Tag = "div",
  style,
  ...rest
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, [interactive]);

  const variantClass =
    variant === "strong"
      ? "glass glass-strong"
      : variant === "soft"
      ? "glass-soft"
      : variant === "floating"
      ? "glass glass-floating"
      : "glass";

  const Comp = Tag as any;

  return (
    <Comp
      ref={ref as any}
      onMouseMove={onMove}
      className={cn(variantClass, className)}
      style={style as CSSProperties}
      {...rest}
    >
      {children}
    </Comp>
  );
}
