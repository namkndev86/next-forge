import React, { forwardRef } from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, style, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "0.4rem", width: "100%" }}>
        {label && (
          <label htmlFor={inputId} style={{ fontSize: "0.875rem", fontWeight: 500, color: "var(--ui-text-secondary, #9ca3af)" }}>
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          style={{
            backgroundColor: "var(--ui-surface, #121215)",
            border: `1px solid ${error ? "var(--ui-destructive, #ef4444)" : "var(--ui-border, rgba(255,255,255,0.1))"}`,
            borderRadius: "var(--ui-radius-md, 8px)",
            padding: "0.6rem 0.8rem",
            color: "var(--ui-text-primary, #f3f4f6)",
            fontSize: "1rem",
            outline: "none",
            width: "100%",
            ...style,
          }}
          {...props}
        />
        {error && (
          <span style={{ fontSize: "0.75rem", color: "var(--ui-destructive, #ef4444)" }}>
            {error}
          </span>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
