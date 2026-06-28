"use client";

import type { ReactNode } from "react";
import { useAuth, type Role, type User } from "./session";

export type Permission =
  | "read:dashboard"
  | "read:users"
  | "write:users"
  | "delete:users"
  | "read:settings"
  | "write:settings";

const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  admin: [
    "read:dashboard",
    "read:users",
    "write:users",
    "delete:users",
    "read:settings",
    "write:settings",
  ],
  member: ["read:dashboard", "read:users", "write:settings"],
  guest: ["read:dashboard"],
};

export function hasPermission(user: User | null, permission: Permission): boolean {
  if (!user) return false;
  const userPermissions = ROLE_PERMISSIONS[user.role] || [];
  return userPermissions.includes(permission);
}

export interface AuthGuardProps {
  permission?: Permission;
  fallback?: ReactNode;
  children: ReactNode;
}

export function AuthGuard({ permission, fallback = null, children }: AuthGuardProps) {
  const { user, isAuthenticated } = useAuth();

  if (!isAuthenticated || !user) {
    return <>{fallback}</>;
  }

  if (permission && !hasPermission(user, permission)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
}
