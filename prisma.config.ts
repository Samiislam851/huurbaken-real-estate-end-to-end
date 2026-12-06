import "dotenv/config";
import { defineConfig } from "prisma/config";

// Prisma CLI config (migrate, db push, studio, generate).
// Migrations should use Neon's direct (non-pooled) connection; the app runtime
// uses the pooled DATABASE_URL (see src/lib/prisma.ts).
export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    url: process.env.DIRECT_URL ?? process.env.DATABASE_URL,
  },
});
