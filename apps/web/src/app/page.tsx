import { APP_CONFIG } from "@repo/config";
import { Badge } from "@repo/ui";
import { MetricsGrid } from "@/modules/dashboard";
import { UserTable } from "@/modules/users";
import { SettingsForm } from "@/modules/settings";
import { LoginCard } from "@/modules/auth";

export default function HomePage() {
  return (
    <div style={{ padding: "3rem 2rem", maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "2.5rem" }}>
      <header>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "0.5rem" }}>
          <h1 style={{ fontSize: "2.2rem", fontWeight: 700 }}>
            {APP_CONFIG.name}
          </h1>
          <Badge variant="success">Reference Modules Operational</Badge>
        </div>
        <p style={{ color: "var(--ui-text-secondary)", fontSize: "1.1rem" }}>
          Feature-driven architecture demonstrating bounded domain contexts, RBAC guards, TanStack Query, and Zustand client state.
        </p>
      </header>

      <section>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem", color: "var(--ui-text-muted)" }}>SYSTEM OVERVIEW</h2>
        <MetricsGrid />
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(360px, 1fr))", gap: "2rem" }}>
        <section>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem", color: "var(--ui-text-muted)" }}>AUTHENTICATION & IDENTITY</h2>
          <LoginCard />
        </section>

        <section>
          <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem", color: "var(--ui-text-muted)" }}>CLIENT STATE MANAGEMENT</h2>
          <SettingsForm />
        </section>
      </div>

      <section>
        <h2 style={{ fontSize: "1.25rem", fontWeight: 600, marginBottom: "1rem", color: "var(--ui-text-muted)" }}>ORGANIZATION DATA LAYER</h2>
        <UserTable />
      </section>
    </div>
  );
}
