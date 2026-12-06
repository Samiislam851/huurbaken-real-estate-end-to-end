import type { DefaultSession } from "next-auth";
import type { Role } from "@/lib/auth/roles";

// Adds id, role and the token fields to NextAuth's user, session and JWT types.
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
    accessToken?: string;
    accessTokenExpires: number;
    /** Only ever lives here, inside the encrypted HttpOnly session cookie. */
    refreshToken?: string;
    error?: "RefreshTokenError";
  }
}
