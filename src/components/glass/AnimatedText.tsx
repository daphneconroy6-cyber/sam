"use client";

import { ReactNode } from "react";
import { motion, Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedTextProps {
  text: string | string[];
  className?: string;
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "span" | "div";
  delay?: number;
  stagger?: number;
  once?: boolean;
  children?: ReactNode;
}

const word: Variants = {
  hidden: { y: "110%", opacity: 0 },
  show: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: {
      duration: 0.9,
      delay: i * 0.04,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

export function AnimatedText({
  text,
  className,
  as = "h2",
  delay = 0,
  stagger = 0.04,
  once = true,
}: AnimatedTextProps) {
  const lines = Array.isArray(text) ? text : [text];
  const Tag = as as any;

  return (
    <Tag className={cn(className)} style={{ overflow: "hidden" }}>
      {lines.map((line, li) => (
        <motion.span
          key={li}
          initial="hidden"
          whileInView="show"
          viewport={{ once, margin: "-10% 0px" }}
          style={{ display: "block", overflow: "hidden" }}
        >
          {line.split(" ").map((w, wi) => (
            <motion.span
              key={wi}
              custom={li * 8 + wi + delay * 10}
              variants={word}
              style={{ display: "inline-block", marginRight: "0.22em" }}
              transition={{ delay: delay + wi * stagger }}
            >
              {w}
            </motion.span>
          ))}
        </motion.span>
      ))}
    </Tag>
  );
}
