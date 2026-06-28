import React, { forwardRef } from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "destructive" | "outline";
  size?: "sm" | "md" | "lg";
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", style, children, ...props }, ref) => {
    const getVariantStyle = (): React.CSSProperties => {
      switch (variant) {
        case "secondary":
          return { backgroundColor: "var(--ui-surface-hover, #1a1a1f)", color: "var(--ui-text-primary, #f3f4f6)", border: "1px solid var(--ui-border, rgba(255,255,255,0.1))" };
        case "destructive":
          return { backgroundColor: "var(--ui-destructive, #ef4444)", color: "#ffffff", border: "none" };
        case "outline":
          return { backgroundColor: "transparent", color: "var(--ui-text-primary, #f3f4f6)", border: "1px solid var(--ui-border, rgba(255,255,255,0.1))" };
        default:
          return { backgroundColor: "var(--ui-accent, #6366f1)", color: "var(--ui-accent-text, #ffffff)", border: "none" };
      }
    };

    const getSizeStyle = (): React.CSSProperties => {
      switch (size) {
        case "sm":
          return { padding: "0.4rem 0.8rem", fontSize: "0.875rem" };
        case "lg":
          return { padding: "0.8rem 1.6rem", fontSize: "1.125rem" };
        default:
          return { padding: "0.6rem 1.2rem", fontSize: "1rem" };
      }
    };

    return (
      <button
        ref={ref}
        style={{
          borderRadius: "var(--ui-radius-md, 8px)",
          fontWeight: 600,
          cursor: "pointer",
          transition: "all 0.2s ease",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          ...getVariantStyle(),
          ...getSizeStyle(),
          ...style,
        }}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
