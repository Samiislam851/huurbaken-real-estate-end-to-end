"use client";

import type { ReactNode } from "react";
import { SessionProvider } from "next-auth/react";

// Makes the login state available everywhere through useSession() / useCurrentUser().
// The session is fetched on the client (/api/auth/session), so public pages stay statically rendered.
const AuthProvider = ({ children }: { children: ReactNode }) => (
  <SessionProvider refetchOnWindowFocus>{children}</SessionProvider>
);

export default AuthProvider;
