import type { DefaultSession } from "next-auth";
import type { Role } from "@/lib/auth/roles";

// Adds `id` and `role` to NextAuth's user, session and JWT types.
declare module "next-auth" {
  interface User {
    id: string;
    role: Role;
  }

  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: Role;
    };
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: Role;
  }
}
