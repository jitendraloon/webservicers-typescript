import * as React from "react";

export type BadgeTone = "neutral" | "primary" | "success" | "warning" | "danger";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
}

const TONE: Record<BadgeTone, { bg: string; fg: string }> = {
  neutral: { bg: "var(--app-accent)", fg: "var(--app-muted)" },
  primary: { bg: "var(--app-accent)", fg: "var(--app-primary)" },
  success: { bg: "var(--app-success-soft)", fg: "var(--app-success)" },
  warning: { bg: "var(--app-warning-soft)", fg: "var(--app-warning)" },
  danger: { bg: "var(--app-danger-soft)", fg: "var(--app-danger)" },
};

export function Badge({ tone = "neutral", className = "", children, style, ...rest }: BadgeProps) {
  const t = TONE[tone];
  return (
    <span
      className={`pill ${className}`.trim()}
      style={{ background: t.bg, color: t.fg, ...style }}
      {...rest}
    >
      {children}
    </span>
  );
}

/** Map a status string to a tone. */
export function statusTone(status: string): BadgeTone {
  const s = status.toUpperCase();
  if (["PAID", "COMPLETED", "ACTIVE", "RESOLVED", "CLOSED", "SUCCESS"].includes(s)) return "success";
  if (["PENDING", "AWAITING_REPLY", "IN_PROGRESS", "DRAFT", "INITIATED"].includes(s)) return "primary";
  if (["OVERDUE", "URGENT", "FAILED", "SUSPENDED"].includes(s)) return "danger";
  if (["CANCELLED", "REFUNDED", "ARCHIVED"].includes(s)) return "neutral";
  return "warning";
}