// Shared by the proxy, server code and client components — keep it free of server-only imports.
// Permission keys must match the `permissions` table (created by the init migration).
// Access checks use these keys, never role names, so roles can change without code changes.

export const PERMISSIONS = [
  "lead.create.own",
  "lead.read.own",
  "lead.read.assigned",
  "lead.read.all",
  "lead.update.assigned",
  "lead.update.all",
  "lead.assign",
  "lead.note.create",
  "profile.update.own",
  "user.manage",
  "role.manage",
] as const;

export type Permission = (typeof PERMISSIONS)[number];

export const isPermission = (value: unknown): value is Permission =>
  typeof value === "string" && (PERMISSIONS as readonly string[]).includes(value);

/** True when the user has this permission. */
export const can = (granted: readonly string[] | null | undefined, permission: Permission) =>
  !!granted?.includes(permission);

/** True when the user has at least one of these permissions (an empty list means "any signed-in user"). */
export const canAny = (granted: readonly string[] | null | undefined, required: readonly Permission[]) =>
  required.length === 0 || required.some((p) => can(granted, p));

/** Any of these opens the admin area. */
export const ADMIN_AREA: readonly Permission[] = ["lead.read.all", "lead.read.assigned", "user.manage"];
