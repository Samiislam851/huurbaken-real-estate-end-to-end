import "server-only";
import { hash } from "@node-rs/argon2";
import { Prisma } from "@/generated/prisma/client";
import { PAGE_SIZE } from "@/lib/admin/schemas";
import type { Role } from "@/lib/auth/roles";
import type { PublicUser } from "@/server/auth/user-store";
import { prisma } from "@/server/prisma";
import { AdminError } from "./errors";

type Actor = Pick<PublicUser, "id" | "permissions">;

export async function listUsers({ q, role, page }: { q?: string; role?: Role; page: number }) {
  const search = q?.trim();
  const where: Prisma.UserWhereInput = {
    ...(role ? { role: { key: role } } : {}),
    ...(search
      ? { OR: [{ name: { contains: search, mode: "insensitive" } }, { email: { contains: search, mode: "insensitive" } }] }
      : {}),
  };
  const [items, total, byRole] = await Promise.all([
    prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        phone: true,
        isActive: true,
        lastLoginAt: true,
        createdAt: true,
        role: { select: { key: true, name: true } },
        _count: { select: { properties: true, assignedLeads: true } },
      },
      orderBy: [{ isActive: "desc" }, { createdAt: "desc" }],
      take: PAGE_SIZE,
      skip: (page - 1) * PAGE_SIZE,
    }),
    prisma.user.count({ where }),
    prisma.user.groupBy({ by: ["roleId"], _count: { _all: true } }),
  ]);
  return { items, total, byRole };
}

/** Roles with their permission keys and number of users — the RBAC overview. */
export const listRoles = () =>
  prisma.role.findMany({
    select: {
      id: true,
      key: true,
      name: true,
      isDefault: true,
      permissions: { select: { permission: { select: { key: true, description: true } } } },
      _count: { select: { users: true } },
    },
    orderBy: { name: "asc" },
  });

export const listPermissions = () =>
  prisma.permission.findMany({ select: { key: true, description: true }, orderBy: { key: "asc" } });

/** Admins only (route checks user.manage). Staff accounts are never created through public sign-up. */
export async function createStaff(input: { name: string; email: string; password: string; roleKey: Role }) {
  const role = await prisma.role.findUnique({ where: { key: input.roleKey }, select: { id: true } });
  if (!role) throw new AdminError(400, "unknown_role");
  try {
    return await prisma.user.create({
      data: { name: input.name, email: input.email, passwordHash: await hash(input.password), roleId: role.id },
      select: { id: true },
    });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
      throw new AdminError(400, "email_taken");
    }
    throw error;
  }
}

/** How many active users can still manage users — never let this reach zero. */
const activeManagers = () =>
  prisma.user.count({
    where: { isActive: true, role: { permissions: { some: { permission: { key: "user.manage" } } } } },
  });

export async function updateUser(actor: Actor, id: string, change: { roleKey?: Role; isActive?: boolean }) {
  const target = await prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      isActive: true,
      role: { select: { key: true, permissions: { select: { permission: { select: { key: true } } } } } },
    },
  });
  if (!target) throw new AdminError(404, "not_found");

  // Safeguards: you can't lock yourself out, and the last user manager can't be removed.
  if (target.id === actor.id && (change.isActive === false || (change.roleKey && change.roleKey !== target.role.key))) {
    throw new AdminError(400, "self_change");
  }

  let roleId: string | undefined;
  let newRoleManages = target.role.permissions.some((p) => p.permission.key === "user.manage");
  if (change.roleKey && change.roleKey !== target.role.key) {
    const role = await prisma.role.findUnique({
      where: { key: change.roleKey },
      select: { id: true, permissions: { select: { permission: { select: { key: true } } } } },
    });
    if (!role) throw new AdminError(400, "unknown_role");
    roleId = role.id;
    newRoleManages = role.permissions.some((p) => p.permission.key === "user.manage");
  }

  const targetManagesNow = target.isActive && target.role.permissions.some((p) => p.permission.key === "user.manage");
  const targetManagesAfter = (change.isActive ?? target.isActive) && newRoleManages;
  if (targetManagesNow && !targetManagesAfter && (await activeManagers()) <= 1) {
    throw new AdminError(400, "last_admin");
  }

  await prisma.user.update({
    where: { id },
    data: { ...(roleId ? { roleId } : {}), ...(change.isActive !== undefined ? { isActive: change.isActive } : {}) },
  });
}
