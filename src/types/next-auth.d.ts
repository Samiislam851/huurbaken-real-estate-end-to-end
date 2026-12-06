import type { DefaultSession } from "next-auth";
import type { Permission } from "@/lib/auth/permissions";
import type { Role } from "@/lib/auth/roles";

// Adds id, role and the token fields to NextAuth's user, session and JWT types.
declare module "next-auth" {
  interface User {
    id: string;
    role: Role;
    permissions: Permission[];
  }

  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: Role;
      /** Refreshed with the access token (≤ 15 min old). Pages and API routes re-check the database. */
      permissions: Permission[];
    };
    /** Short-lived token for "Authorization: Bearer …" API calls. */
    accessToken?: string;
    /** Epoch milliseconds. */
    accessTokenExpires?: number;
    /** Set when the refresh token is no longer valid: the user must sign in again. */
    error?: "RefreshTokenError";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: Role;
    permissions?: Permission[];
    accessToken?: string;
    accessTokenExpires: number;
    /** Only ever lives here, inside the encrypted HttpOnly session cookie. */
    refreshToken?: string;
    error?: "RefreshTokenError";
  }
}
