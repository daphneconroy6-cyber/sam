import { ReactNode } from "react";
import { AnimatedText } from "./AnimatedText";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow?: string;
  title: string | string[];
  subtitle?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  className,
}: Props) {
  return (
    <div
      className={cn("section-head", className)}
      style={{
        alignItems: align === "center" ? "center" : "flex-start",
        textAlign: align === "center" ? "center" : "left",
      }}
    >
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <AnimatedText as="h2" text={title} className="ink-text" />
      {subtitle && (
        <p style={{ maxWidth: 620, color: "var(--ink-soft)" }}>{subtitle}</p>
      )}
    </div>
  );
}
