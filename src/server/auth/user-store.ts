import "server-only";
import { randomUUID } from "node:crypto";
import { hash, verify } from "@node-rs/argon2";
import { DEFAULT_ROLE, type Role } from "@/lib/auth/roles";
import type { RegisterInput } from "@/lib/auth/schemas";

// TEMPORARY in-memory user store for development.
// - Accounts live in server memory: they reset when the server restarts and are not shared
//   between server instances, so this must NOT be used for real users.
// - Replace the three exported functions with Prisma queries when the database is ready;
//   nothing else in the auth code needs to change.

export interface StoredUser {
  id: string;
  name: string;
  email: string;
  phone?: string;
  passwordHash: string;
  role: Role;
  createdAt: Date;
}

export type PublicUser = Omit<StoredUser, "passwordHash">;

// Keep the map on globalThis so it survives hot reloads in `next dev`.
const globalStore = globalThis as unknown as { __huurbakenUsers?: Map<string, StoredUser> };
const users = (globalStore.__huurbakenUsers ??= new Map<string, StoredUser>());

// A demo account so sign-in can be tried immediately in development.
const DEMO = {
  email: (process.env.DEV_DEMO_EMAIL || "demo@huurbaken.com").toLowerCase(),
  password: process.env.DEV_DEMO_PASSWORD || "demo-password",
};

let seeded: Promise<void> | undefined;
const seed = () =>
  (seeded ??= (async () => {
    if (process.env.NODE_ENV === "production" || users.has(DEMO.email)) return;
    users.set(DEMO.email, {
      id: randomUUID(),
      name: "Demo Owner",
      email: DEMO.email,
      passwordHash: await hash(DEMO.password),
      role: DEFAULT_ROLE,
      createdAt: new Date(),
    });
  })());

const toPublic = (user: StoredUser): PublicUser => {
  const { passwordHash, ...rest } = user;
  void passwordHash; // never leaves this module
  return rest;
};

/** Returns the user when the email + password match, otherwise null. */
export async function verifyCredentials(email: string, password: string): Promise<PublicUser | null> {
  await seed();
  const user = users.get(email.toLowerCase());
  if (!user) {
    // Hash anyway so a missing account takes about as long as a wrong password (no user enumeration by timing).
    await hash(password);
    return null;
  }
  return (await verify(user.passwordHash, password)) ? toPublic(user) : null;
}

/** Creates an account with the default role. Returns null if the email is already registered. */
export async function createUser(input: RegisterInput): Promise<PublicUser | null> {
  await seed();
  const email = input.email.toLowerCase();
  if (users.has(email)) return null;

  const user: StoredUser = {
    id: randomUUID(),
    name: input.name,
    email,
    phone: input.phone,
    passwordHash: await hash(input.password),
    role: DEFAULT_ROLE, // never taken from the request
    createdAt: new Date(),
  };
  users.set(email, user);
  return toPublic(user);
}

export async function findUserById(id: string): Promise<PublicUser | null> {
  await seed();
  for (const user of users.values()) if (user.id === id) return toPublic(user);
  return null;
}
