import type { HTMLAttributes, ReactNode } from "react";
import clsx from "clsx";
import { motion } from "framer-motion";

interface SectionProps extends Omit<HTMLAttributes<HTMLElement>, "title"> {
  eyebrow?: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  align?: "left" | "center";
  children?: ReactNode;
}

export function Section({
  eyebrow,
  title,
  subtitle,
  align = "center",
  className,
  children,
  id,
  ...rest
}: SectionProps) {
  return (
    <section id={id} className={clsx("py-20 md:py-28", className)} {...rest}>
      <div className="container-page">
        {(eyebrow || title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className={clsx("mb-12 md:mb-16", align === "center" && "text-center mx-auto max-w-2xl")}
          >
            {eyebrow && (
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-[var(--color-accent-2)]">
                {eyebrow}
              </span>
            )}
            {title && <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight">{title}</h2>}
            {subtitle && <p className="mt-4 text-[var(--color-text-dim)] text-base md:text-lg leading-relaxed">{subtitle}</p>}
          </motion.div>
        )}
        {children}
      </div>
    </section>
  );
}
