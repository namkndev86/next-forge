# Role-Based Access Control (RBAC) Specification

We implement a granular Role-Based Access Control matrix mapping organizational roles to explicit domain permissions.

## Role Hierarchy Matrix

| Role | Allowed Permissions | Description |
| --- | --- | --- |
| **`admin`** | All Permissions (`*`) | Full tenant and system management rights. |
| **`member`** | `read:dashboard`, `write:profile`, `read:users` | Standard organization member capability. |
| **`guest`** | `read:dashboard` | Read-only transient spectator access. |

## Permission Checking Protocol
```typescript
if (hasPermission(user, 'users:delete')) {
  // Execute privileged action
}
```
