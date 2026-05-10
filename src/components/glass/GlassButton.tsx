"use client";

import Link from "next/link";
import { ButtonHTMLAttributes, ReactNode, useCallback, useRef } from "react";
import { cn } from "@/lib/utils";

type Variant = "default" | "primary" | "ghost";

interface Base {
  variant?: Variant;
  iconLeft?: ReactNode;
  iconRight?: ReactNode;
  className?: string;
  children?: ReactNode;
}

type AsButton = Base & ButtonHTMLAttributes<HTMLButtonElement> & { href?: never };
type AsLink = Base & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

export function GlassButton(props: AsButton | AsLink) {
  const ref = useRef<HTMLButtonElement | HTMLAnchorElement>(null);

  const handleMove = useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current as HTMLElement | null;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
  }, []);

  const cls = cn(
    "btn",
    props.variant === "primary" && "btn-primary",
    props.variant === "ghost" && "btn-ghost",
    props.className
  );

  const inner = (
    <>
      {props.iconLeft}
      <span>{props.children}</span>
      {props.iconRight}
    </>
  );

  if ("href" in props && props.href) {
    const { href, target, rel, onClick } = props;
    const isExternal = /^https?:\/\//.test(href);
    if (isExternal) {
      return (
        <a
          ref={ref as React.RefObject<HTMLAnchorElement>}
          href={href}
          target={target ?? "_blank"}
          rel={rel ?? "noreferrer"}
          className={cls}
          onMouseMove={handleMove}
          onClick={onClick}
        >
          {inner}
        </a>
      );
    }
    return (
      <Link
        ref={ref as React.RefObject<HTMLAnchorElement>}
        href={href}
        className={cls}
        onMouseMove={handleMove}
        onClick={onClick}
      >
        {inner}
      </Link>
    );
  }

  const { variant, iconLeft, iconRight, className, children, ...rest } =
    props as AsButton;
  void variant;
  void iconLeft;
  void iconRight;
  void className;
  void children;

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={cls}
      onMouseMove={handleMove}
      {...rest}
    >
      {inner}
    </button>
  );
}
