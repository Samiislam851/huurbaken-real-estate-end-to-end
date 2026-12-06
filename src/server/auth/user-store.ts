import "server-only";
import { hash, verify } from "@node-rs/argon2";
import { Prisma } from "@/generated/prisma/client";
import { isRole, type Role } from "@/lib/auth/roles";
import type { RegisterInput } from "@/lib/auth/schemas";
import { prisma } from "@/server/prisma";

// Users in PostgreSQL (Prisma). The password hash never leaves this module.

export interface PublicUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
}

const select = { id: true, name: true, email: true, phone: true, isActive: true, role: { select: { key: true } } } as const;

const toPublic = (user: { id: string; name: string; email: string; phone: string | null; role: { key: string } }) =>
  isRole(user.role.key)
    ? { id: user.id, name: user.name, email: user.email, phone: user.phone, role: user.role.key }
    : null;

/** Returns the user when the email + password match and the account is active, otherwise null. */
export async function verifyCredentials(email: string, password: string): Promise<PublicUser | null> {
  const user = await prisma.user.findUnique({
    where: { email: email.toLowerCase() },
    select: { ...select, passwordHash: true },
  });
  if (!user || !user.isActive) {
    // Hash anyway so a missing account takes about as long as a wrong password (no user enumeration by timing).
    await hash(password);
    return null;
  }
  if (!(await verify(user.passwordHash, password))) return null;

  await prisma.user.update({ where: { id: user.id }, data: { lastLoginAt: new Date() } });
  return toPublic(user);
}

/** Creates an account with the default role. Returns null if the email is already registered. */
export async function createUser(input: RegisterInput): Promise<PublicUser | null> {
  const defaultRole = await prisma.role.findFirst({ where: { isDefault: true }, select: { id: true } });
  if (!defaultRole) throw new Error("No default role in the database — apply the migrations first.");

  try {
    const user = await prisma.user.create({
      data: {
        name: input.name,
        email: input.email.toLowerCase(),
        phone: input.phone,
        passwordHash: await hash(input.password),
        roleId: defaultRole.id, // never taken from the request
      },
      select,
    });
    return toPublic(user);
  } catch (error) {
    // Unique email violation → already registered.
    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") return null;
    throw error;
  }
}

/** The user by id, or null when missing or blocked (isActive = false). */
export async function findActiveUser(id: string): Promise<PublicUser | null> {
  const user = await prisma.user.findUnique({ where: { id }, select });
  return user?.isActive ? toPublic(user) : null;
}
