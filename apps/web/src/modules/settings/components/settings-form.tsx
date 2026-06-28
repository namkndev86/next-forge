"use client";

import { Card, Button, Badge } from "@repo/ui";
import { useUIStore } from "@repo/core";

export function SettingsForm() {
  const { sidebarOpen, toggleSidebar, theme, setTheme } = useUIStore();

  return (
    <Card title="Workspace Settings" description="Manage local client preferences and Zustand state.">
      <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h4 style={{ fontWeight: 600 }}>Sidebar State</h4>
            <p style={{ color: "var(--ui-text-secondary)", fontSize: "0.875rem" }}>Toggle global layout navigation</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <Badge variant={sidebarOpen ? "success" : "warning"}>{sidebarOpen ? "Open" : "Collapsed"}</Badge>
            <Button size="sm" variant="outline" onClick={toggleSidebar}>Toggle</Button>
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h4 style={{ fontWeight: 600 }}>Active Theme</h4>
            <p style={{ color: "var(--ui-text-secondary)", fontSize: "0.875rem" }}>Switch visual color scheme</p>
          </div>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <Button size="sm" variant={theme === "dark" ? "primary" : "outline"} onClick={() => setTheme("dark")}>Dark</Button>
            <Button size="sm" variant={theme === "light" ? "primary" : "outline"} onClick={() => setTheme("light")}>Light</Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
