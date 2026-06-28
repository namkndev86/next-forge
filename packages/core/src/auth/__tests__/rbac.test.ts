import { describe, it, expect } from "vitest";
import { hasPermission } from "../rbac";
import type { User } from "../session";

describe("RBAC Permissions", () => {
  const adminUser: User = { id: "1", name: "Admin", email: "admin@test.com", role: "admin" };
  const memberUser: User = { id: "2", name: "Member", email: "member@test.com", role: "member" };
  const guestUser: User = { id: "3", name: "Guest", email: "guest@test.com", role: "guest" };

  it("grants full permissions to admin", () => {
    expect(hasPermission(adminUser, "delete:users")).toBe(true);
    expect(hasPermission(adminUser, "read:dashboard")).toBe(true);
  });

  it("restricts member permissions appropriately", () => {
    expect(hasPermission(memberUser, "read:dashboard")).toBe(true);
    expect(hasPermission(memberUser, "delete:users")).toBe(false);
  });

  it("restricts guest permissions appropriately", () => {
    expect(hasPermission(guestUser, "read:dashboard")).toBe(true);
    expect(hasPermission(guestUser, "write:settings")).toBe(false);
  });

  it("returns false for null users", () => {
    expect(hasPermission(null, "read:dashboard")).toBe(false);
  });
});
