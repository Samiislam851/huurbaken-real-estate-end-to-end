import NextAuth from "next-auth";
import { authOptions } from "@/server/auth/options";

// NextAuth endpoints: /api/auth/signin, /callback/credentials, /session, /csrf, /signout, ...
const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };
