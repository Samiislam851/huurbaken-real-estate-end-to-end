// Seeds one admin account from SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD (never hard-coded).
// Roles and permissions come from the migrations, so run `yarn db:deploy` first.
// Re-running resets this account's password and role to the values in .env.local / .env.
// Run: yarn db:seed
import { loadEnvConfig } from "@next/env";
import { hash } from "@node-rs/argon2";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

// Same env loading as Next.js (.env, .env.local, ...).
loadEnvConfig(process.cwd());

const connectionString = process.env.DIRECT_URL ?? process.env.DATABASE_URL;
const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.SEED_ADMIN_PASSWORD;
const name = process.env.SEED_ADMIN_NAME?.trim() || "Administrator";

if (!connectionString) throw new Error("Set DATABASE_URL (or DIRECT_URL) before seeding.");
if (!email || !password) throw new Error("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD before seeding.");

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

async function main() {
  const admin = await prisma.role.findUnique({ where: { key: "ADMIN" } });
  if (!admin) throw new Error('Role "ADMIN" not found. Run `yarn db:deploy` to apply the migrations first.');

  await prisma.user.upsert({
    where: { email: email! },
    update: { passwordHash: await hash(password!), roleId: admin.id, isActive: true },
    create: { email: email!, name, passwordHash: await hash(password!), roleId: admin.id },
  });
  console.log(`Admin account ready: ${email}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
