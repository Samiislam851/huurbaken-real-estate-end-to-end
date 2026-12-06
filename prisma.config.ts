import { loadEnvConfig } from "@next/env";
import { defineConfig } from "prisma/config";

// Load .env, .env.local, etc. the same way Next.js does, so DATABASE_URL / DIRECT_URL
// can live in .env.local.
loadEnvConfig(process.cwd());

// Prisma CLI config (migrate, db push, studio, generate).
// Migrations should use Neon's direct (non-pooled) connection; the app runtime
// uses the pooled DATABASE_URL (see src/server/prisma.ts).
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
    seed: "tsx prisma/seed.ts",
  },
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
  },
});
