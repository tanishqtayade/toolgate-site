import { forwardRef } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import clsx from "clsx";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  icon?: ReactNode;
  as?: "button" | "a";
  href?: string;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", icon, className, children, as, href, ...props },
  ref
) {
  const classes = clsx(
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 focus-ring whitespace-nowrap",
    size === "md" ? "px-4 py-2.5 text-sm" : "px-6 py-3.5 text-base",
    variant === "primary" &&
      "bg-[linear-gradient(120deg,var(--color-accent-1),var(--color-accent-2))] text-white shadow-[0_0_0_1px_rgba(255,255,255,0.08)_inset] hover:shadow-[0_0_24px_-4px_var(--color-accent-2)] hover:-translate-y-0.5",
    variant === "secondary" &&
      "bg-[var(--color-surface)] text-[var(--color-text)] border border-[var(--color-border)] hover:border-[var(--color-accent-1)] hover:-translate-y-0.5",
    variant === "ghost" && "text-[var(--color-text-dim)] hover:text-[var(--color-text)]",
    className
  );

  if (as === "a" && href) {
    return (
      <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
        {icon}
        {children}
      </a>
    );
  }

  return (
    <button ref={ref} className={classes} {...props}>
      {icon}
      {children}
    </button>
  );
});
