import { describe, it, expect } from "vitest";
import { escapeHtml, sanitizeString } from "../sanitization";

describe("Security Sanitization", () => {
  it("escapes malicious HTML characters", () => {
    const malicious = '<script>alert("xss")</script>';
    const escaped = escapeHtml(malicious);
    expect(escaped).toBe('&lt;script&gt;alert(&quot;xss&quot;)&lt;/script&gt;');
  });

  it("trims and sanitizes input strings", () => {
    const raw = "  <img src=x onerror=alert(1)>  ";
    const clean = sanitizeString(raw);
    expect(clean).toBe("&lt;img src=x onerror=alert(1)&gt;");
  });
});
