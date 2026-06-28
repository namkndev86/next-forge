"use client";

import { Card, Button, Badge } from "@repo/ui";
import { useAuth } from "@repo/core";

export function LoginCard() {
  const { user, isAuthenticated, logout, login } = useAuth();

  return (
    <Card title="Authentication Status" description="Active user identity and RBAC role state.">
      {isAuthenticated && user ? (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ fontWeight: 600 }}>{user.name}</p>
            <p style={{ color: "var(--ui-text-secondary)", fontSize: "0.875rem" }}>{user.email}</p>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <Badge variant="success">{user.role}</Badge>
            <Button size="sm" variant="destructive" onClick={logout}>Logout</Button>
          </div>
        </div>
      ) : (
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ color: "var(--ui-text-muted)" }}>No active authentication session.</p>
          <Button
            size="sm"
            variant="primary"
            onClick={() =>
              login(
                { id: "usr-1", name: "Sarah Connor", email: "sarah@next-forge.com", role: "admin" },
                { token: "mock-jwt", expiresAt: new Date().toISOString() }
              )
            }
          >
            Authenticate Mock Admin
          </Button>
        </div>
      )}
    </Card>
  );
}
