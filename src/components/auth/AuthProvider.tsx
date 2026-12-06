"use client";

import { useEffect, type ReactNode } from "react";
import { SessionProvider, useSession } from "next-auth/react";
import { endExpiredSession, syncSession } from "@/lib/auth/api-client";

// Keeps apiFetch() in step with the session, and signs out when the refresh token is no longer valid.
function AccessTokenSync() {
  const { data } = useSession();

  useEffect(() => {
    syncSession(data);
  }, [data]);

  useEffect(() => {
    if (data?.error === "RefreshTokenError") endExpiredSession();
  }, [data?.error]);

  return null;
}

// Makes the login state available everywhere through useSession() / useCurrentUser().
// The session is fetched on the client (/api/auth/session), so public pages stay statically rendered.
const AuthProvider = ({ children }: { children: ReactNode }) => (
  <SessionProvider refetchOnWindowFocus>
    <AccessTokenSync />
    {children}
  </SessionProvider>
);

export default AuthProvider;
