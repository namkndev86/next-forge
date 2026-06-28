"use client";

import { Card, Badge, Spinner } from "@repo/ui";
import { AuthGuard } from "@repo/core";
import { useUsers } from "../hooks/use-users";
import type { MemberUser } from "../types/user";

export function UserTable() {
  const { data: users, isLoading } = useUsers();

  if (isLoading) {
    return (
      <Card title="Organization Members">
        <div style={{ display: "flex", justifyContent: "center", padding: "2rem" }}>
          <Spinner size={32} />
        </div>
      </Card>
    );
  }

  return (
    <Card title="Organization Members" description="Manage user access and RBAC permissions.">
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
          <thead>
            <tr style={{ borderBottom: "1px solid var(--ui-border)" }}>
              <th style={{ padding: "0.8rem", color: "var(--ui-text-muted)" }}>Name</th>
              <th style={{ padding: "0.8rem", color: "var(--ui-text-muted)" }}>Email</th>
              <th style={{ padding: "0.8rem", color: "var(--ui-text-muted)" }}>Role</th>
              <th style={{ padding: "0.8rem", color: "var(--ui-text-muted)" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users?.map((u: MemberUser) => (
              <tr key={u.id} style={{ borderBottom: "1px solid var(--ui-border)" }}>
                <td style={{ padding: "0.8rem", fontWeight: 600 }}>{u.name}</td>
                <td style={{ padding: "0.8rem", color: "var(--ui-text-secondary)" }}>{u.email}</td>
                <td style={{ padding: "0.8rem" }}>
                  <Badge variant={u.role === "admin" ? "destructive" : "info"}>{u.role}</Badge>
                </td>
                <td style={{ padding: "0.8rem" }}>
                  <AuthGuard permission="delete:users" fallback={<span style={{ color: "var(--ui-text-muted)", fontSize: "0.85rem" }}>Read Only</span>}>
                    <button style={{ color: "var(--ui-destructive)", background: "none", border: "none", cursor: "pointer", fontWeight: 600 }}>
                      Revoke
                    </button>
                  </AuthGuard>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
