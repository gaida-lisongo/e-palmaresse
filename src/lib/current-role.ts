export type UserRole = "user" | "admin" | "super-admin";

export function getClientRole(): UserRole {
  if (typeof window !== "undefined") {
    const stored = window.localStorage.getItem("role");
    if (stored === "user" || stored === "admin" || stored === "super-admin") return stored;
  }

  const envRole = process.env.NEXT_PUBLIC_USER_ROLE;
  if (envRole === "user" || envRole === "admin" || envRole === "super-admin") return envRole;

  return "super-admin";
}

export function hasAtLeastRole(role: UserRole, required: UserRole) {
  const order: Record<UserRole, number> = { user: 0, admin: 1, "super-admin": 2 };
  return order[role] >= order[required];
}

