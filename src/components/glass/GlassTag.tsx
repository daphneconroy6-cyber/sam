import { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface GlassTagProps extends HTMLAttributes<HTMLSpanElement> {
  dot?: boolean;
  icon?: ReactNode;
  tone?: "default" | "violet" | "cyan" | "magenta" | "lime";
}

export function GlassTag({
  dot,
  icon,
  tone = "default",
  className,
  children,
  ...rest
}: GlassTagProps) {
  const toneStyle: React.CSSProperties =
    tone === "violet"
      ? { color: "#cdbbff" }
      : tone === "cyan"
      ? { color: "#9befff" }
      : tone === "magenta"
      ? { color: "#ffb4d8" }
      : tone === "lime"
      ? { color: "#c9ffbd" }
      : {};

  return (
    <span className={cn("chip", className)} style={toneStyle} {...rest}>
      {dot && <span className="dot" aria-hidden />}
      {icon}
      {children}
    </span>
  );
}
