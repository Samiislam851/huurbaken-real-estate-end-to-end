import "server-only";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { DEFAULT_ROLE, isRole } from "@/lib/auth/roles";
import { loginSchema } from "@/lib/auth/schemas";
import { verifyCredentials } from "./user-store";

export const authOptions: NextAuthOptions = {
  // Signed, encrypted JWT in an HttpOnly cookie — no session table needed.
  session: { strategy: "jwt", maxAge: 60 * 60 * 24 * 7 },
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
        return user ? { id: user.id, name: user.name, email: user.email, role: user.role } : null;
      },
    }),
  ],
  callbacks: {
    // Copy id + role into the token at sign-in; they travel in the cookie from then on.
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
      }
      return token;
    },
    // Expose them to useSession() / getServerSession().
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = isRole(token.role) ? token.role : DEFAULT_ROLE;
      }
      return session;
    },
  },
  // The proxy adds the locale (/login -> /en/login or /nl/login).
  pages: { signIn: "/login" },
};
