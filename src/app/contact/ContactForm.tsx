"use client";

import { useState } from "react";
import { GlassCard } from "@/components/glass/GlassCard";
import { GlassButton } from "@/components/glass/GlassButton";
import { GlassInput, GlassTextarea } from "@/components/glass/GlassInput";
import { Icon } from "@/components/icons/Icon";

type Status = "idle" | "sending" | "sent" | "error";

const BUDGETS = ["< $10k", "$10 — 30k", "$30 — 80k", "$80k +"];
const SCOPES = ["Product Design", "Interface Engineering", "Design System", "Brand & Motion"];

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const [budget, setBudget] = useState(BUDGETS[1]);
  const [scope, setScope] = useState<string[]>([SCOPES[0]]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setMessage("");

    const data = new FormData(e.currentTarget);
    const payload = {
      name: String(data.get("name") || ""),
      email: String(data.get("email") || ""),
      company: String(data.get("company") || ""),
      brief: String(data.get("brief") || ""),
      budget,
      scope,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus("sent");
      setMessage("Message received. I'll be in touch within 24 hours.");
      (e.target as HTMLFormElement).reset();
      setScope([SCOPES[0]]);
      setBudget(BUDGETS[1]);
    } catch (err) {
      setStatus("error");
      setMessage(
        "Something went wrong. Email me at hello@sam.studio and I'll reply today."
      );
    }
  }

  const toggleScope = (s: string) =>
    setScope((prev) =>
      prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
    );

  return (
    <GlassCard variant="floating" style={{ padding: "clamp(24px, 3.5vw, 40px)" }}>
      <form onSubmit={onSubmit} className="stack" style={{ gap: 18 }}>
        <div className="cols-2">
          <GlassInput label="Name" name="name" placeholder="Jane Doe" required />
          <GlassInput
            label="Email"
            name="email"
            type="email"
            placeholder="jane@studio.com"
            required
          />
        </div>

        <GlassInput label="Company / Studio" name="company" placeholder="Optional" />

        <div className="field">
          <label>Scope</label>
          <div className="row">
            {SCOPES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => toggleScope(s)}
                className="chip"
                style={{
                  background: scope.includes(s)
                    ? "linear-gradient(135deg, rgba(124,92,255,0.45), rgba(0,229,255,0.28))"
                    : undefined,
                  borderColor: scope.includes(s)
                    ? "rgba(255,255,255,0.4)"
                    : undefined,
                  color: scope.includes(s) ? "#fff" : undefined,
                  cursor: "pointer",
                }}
              >
                {scope.includes(s) && <Icon name="check" size={12} />}
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>Budget</label>
          <div className="row">
            {BUDGETS.map((b) => (
              <button
                key={b}
                type="button"
                onClick={() => setBudget(b)}
                className="chip"
                style={{
                  background:
                    budget === b
                      ? "linear-gradient(135deg, rgba(0,229,255,0.35), rgba(157,255,140,0.2))"
                      : undefined,
                  borderColor:
                    budget === b ? "rgba(255,255,255,0.4)" : undefined,
                  color: budget === b ? "#fff" : undefined,
                  cursor: "pointer",
                }}
              >
                {b}
              </button>
            ))}
          </div>
        </div>

        <GlassTextarea
          label="Brief"
          name="brief"
          required
          placeholder="A paragraph, a screenshot, a question. Tell me what surface you want to shape."
        />

        <div
          className="row"
          style={{ justifyContent: "space-between", marginTop: 4 }}
        >
          <span
            style={{
              color:
                status === "error"
                  ? "#ffb0c4"
                  : status === "sent"
                  ? "#b7ffb0"
                  : "var(--ink-mute)",
              fontSize: 13,
              fontFamily: "var(--f-mono)",
              letterSpacing: "0.05em",
            }}
          >
            {message ||
              (status === "sending"
                ? "Sending…"
                : "Your message is encrypted in transit.")}
          </span>
          <GlassButton
            variant="primary"
            iconRight={<Icon name="arrow-right" />}
            disabled={status === "sending"}
            type="submit"
          >
            {status === "sending" ? "Sending…" : "Send the brief"}
          </GlassButton>
        </div>
      </form>
    </GlassCard>
  );
}
