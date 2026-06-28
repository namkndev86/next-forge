# Enterprise Accessibility Standards (WCAG 2.1 AA)

All UI components and interactive elements in this reference architecture must strictly comply with WCAG 2.1 AA accessibility guidelines.

## Mandatory Accessibility Controls

### 1. Semantic HTML
Use native interactive tags (`<button>`, `<a href>`, `<input>`, `<label>`) over non-semantic elements (`<div onClick>`).

### 2. ARIA Attributes and Roles
When custom interactive controls are created, proper ARIA roles (`role="dialog"`, `role="status"`), states (`aria-expanded`, `aria-hidden`), and labels (`aria-label`, `aria-labelledby`) must be explicitly declared.

### 3. Visible Focus Indicators
Focus rings must never be hidden (`outline: none` without replacement is strictly forbidden). Custom focus outlines must provide at least a 3:1 contrast ratio.
