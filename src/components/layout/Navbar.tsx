"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { GlassButton } from "@/components/glass/GlassButton";
import { cn } from "@/lib/utils";
import styles from "./Navbar.module.css";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Work" },
  { href: "/experience", label: "Experience" },
  { href: "/skills", label: "Skills" },
  { href: "/blog", label: "Journal" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href);

  return (
    <>
      <div className={styles.wrap}>
        <nav
          className={cn(
            "glass glass-floating",
            styles.inner
          )}
          style={{
            transform: scrolled ? "translateY(0)" : "translateY(0)",
            boxShadow: scrolled
              ? "0 28px 80px -24px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.2)"
              : undefined,
          }}
          aria-label="Primary"
        >
          <Link href="/" className={styles.brand} aria-label="Home">
            <span className={styles.dot} aria-hidden />
            <span>
              sam<span style={{ color: "var(--ink-mute)" }}>.studio</span>
            </span>
          </Link>

          <div className={styles.links}>
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                className={cn(styles.link, isActive(n.href) && styles.linkActive)}
              >
                {n.label}
              </Link>
            ))}
          </div>

          <div className={styles.cta}>
            <GlassButton href="/contact" variant="primary">
              Let&rsquo;s Talk
            </GlassButton>
          </div>

          <button
            className={cn(styles.burger, open && styles.open)}
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
          </button>
        </nav>
      </div>

      <div
        className={cn(styles.mobile, open && styles.mobileOpen)}
        aria-hidden={!open}
      >
        {NAV.map((n) => (
          <Link
            key={n.href}
            href={n.href}
            className={cn(styles.link, isActive(n.href) && styles.linkActive)}
          >
            {n.label}
          </Link>
        ))}
        <div style={{ marginTop: 16 }}>
          <GlassButton href="/contact" variant="primary">
            Let&rsquo;s Talk
          </GlassButton>
        </div>
      </div>
    </>
  );
}
