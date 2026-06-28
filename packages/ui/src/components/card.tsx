import type { HTMLAttributes } from "react";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
}

export function Card({ title, description, style, children, ...props }: CardProps) {
  return (
    <div
      style={{
        backgroundColor: "var(--ui-surface, #121215)",
        border: "1px solid var(--ui-border, rgba(255, 255, 255, 0.1))",
        borderRadius: "var(--ui-radius-lg, 12px)",
        padding: "1.5rem",
        ...style,
      }}
      {...props}
    >
      {title && <h3 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "0.4rem", color: "var(--ui-text-primary, #f3f4f6)" }}>{title}</h3>}
      {description && <p style={{ fontSize: "0.95rem", color: "var(--ui-text-secondary, #9ca3af)", marginBottom: "1rem" }}>{description}</p>}
      {children}
    </div>
  );
}
