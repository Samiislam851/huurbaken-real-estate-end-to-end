import "server-only";
import type { NextAuthOptions } from "next-auth";
import type { JWT } from "next-auth/jwt";
import CredentialsProvider from "next-auth/providers/credentials";
import { safeCallbackUrl } from "@/lib/auth/access";
import { DEFAULT_ROLE, isRole } from "@/lib/auth/roles";
import { loginSchema } from "@/lib/auth/schemas";
import { REFRESH_TOKEN_TTL, signAccessToken, signRefreshToken, verifyRefreshToken } from "./tokens";
import { findActiveUser, verifyCredentials } from "./user-store";

// Renew a little before the access token actually expires, so it never expires mid-request.
const EXPIRY_MARGIN_MS = 10_000;

/** Uses the refresh token to issue a new access token. Re-reads the user, so blocks and role changes apply. */
async function refreshAccessToken(token: JWT): Promise<JWT> {
  const userId = token.refreshToken ? await verifyRefreshToken(token.refreshToken) : null;
  const user = userId ? await findActiveUser(userId) : null;
  if (!user) return { ...token, accessToken: undefined, accessTokenExpires: 0, error: "RefreshTokenError" };

  const access = await signAccessToken(user);
  return {
    ...token,
    role: user.role,
    permissions: user.permissions,
    accessToken: access.token,
    accessTokenExpires: access.expiresAt,
    error: undefined,
  };
}

export const authOptions: NextAuthOptions = {
  // Encrypted JWT in an HttpOnly cookie. It also carries the refresh token, which browser JS can't read.
  session: { strategy: "jwt", maxAge: REFRESH_TOKEN_TTL },
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    CredentialsProvider({
      name: "Email and password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;
        const user = await verifyCredentials(parsed.data.email, parsed.data.password);
        // Returning null gives the client a generic error: no hint whether the email exists.
        return user
          ? { id: user.id, name: user.name, email: user.email, role: user.role, permissions: user.permissions }
          : null;
      },
    }),
  ],
  callbacks: {
    // Sign-out (and any other next-auth redirect) returns a RELATIVE path, so the browser stays on
    // the host it is on. The default prefixes NEXTAUTH_URL, which sent users from the live site
    // (or a LAN/preview URL) to http://localhost:3000. Other sites are never allowed (open redirect).
    async redirect({ url, baseUrl }) {
      const path = url.startsWith(baseUrl) ? url.slice(baseUrl.length) || "/" : url;
      return safeCallbackUrl(path, "/");
    },
    async jwt({ token, user, trigger, session }) {
      // Sign-in: issue the access + refresh token pair.
      if (user) {
        const access = await signAccessToken(user);
        return {
          ...token,
          id: user.id,
          role: user.role,
          permissions: user.permissions,
          accessToken: access.token,
          accessTokenExpires: access.expiresAt,
          refreshToken: await signRefreshToken(user.id),
          error: undefined,
        };
      }

      // The client forces a refresh after an API call returned 401 (see src/lib/auth/api-client.ts).
      const forced = trigger === "update" && (session as { forceRefresh?: boolean } | undefined)?.forceRefresh === true;
      if (!forced && token.accessToken && Date.now() < token.accessTokenExpires - EXPIRY_MARGIN_MS) return token;

      return refreshAccessToken(token);
    },
    // What useSession() / getServerSession() see. The refresh token is deliberately NOT exposed.
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = isRole(token.role) ? token.role : DEFAULT_ROLE;
        session.user.permissions = token.permissions ?? [];
      }
      session.accessToken = token.accessToken;
      session.accessTokenExpires = token.accessTokenExpires;
      session.error = token.error;
      return session;
    },
  },
  // The proxy adds the locale (/login -> /en/login or /nl/login).
  pages: { signIn: "/login" },
};
