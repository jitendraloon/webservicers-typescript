import * as React from "react";

export type ButtonVariant = "primary" | "outline" | "ghost" | "danger";
export type ButtonSize = "default" | "sm";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const V: Record<ButtonVariant, string> = {
  primary: "btn-primary",
  outline: "btn-outline",
  ghost: "btn-ghost",
  danger: "btn-danger",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "default", type = "button", className = "", disabled, children, ...rest },
  ref,
) {
  const cls = ["btn", V[variant], size === "sm" ? "btn-sm" : "", disabled ? "opacity-50 pointer-events-none" : "", className]
    .filter(Boolean)
    .join(" ");
  return (
    <button ref={ref} type={type} disabled={disabled} className={cls} {...rest}>
      {children}
    </button>
  );
});