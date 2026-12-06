"use client";

import type { Session } from "next-auth";
import { getCsrfToken, getSession, signOut } from "next-auth/react";

// fetch() for our own API with the access token attached, plus silent refresh:
//  - If the token is (about to be) expired, refresh before sending.
//  - If a request still gets 401, refresh once and retry once.
//  - Single flight: only ONE refresh runs at a time. Every other request that fails
//    or starts meanwhile waits for that same refresh, then uses the new token.
// The access token lives only in memory here (never localStorage); the refresh token
// stays in NextAuth's HttpOnly cookie and the refresh itself happens on the server
// (jwt callback in src/server/auth/options.ts).

const EXPIRY_MARGIN_MS = 10_000;

let accessToken: string | null = null;
let expiresAt = 0;
let refreshing: Promise<string | null> | null = null;
let signingOut = false;

/** The refresh token is expired or the account was blocked: sign out (once) and go to the login page. */
export function endExpiredSession() {
  if (signingOut) return;
  signingOut = true;
  void signOut({ callbackUrl: "/login" });
}

const remember = (session: Session | null) => {
  if (session?.error) endExpiredSession();
  accessToken = session?.accessToken && !session.error ? session.accessToken : null;
  expiresAt = accessToken ? (session?.accessTokenExpires ?? 0) : 0;
  return accessToken;
};

/** Called by <AccessTokenSync /> whenever the NextAuth session in React changes. */
export function syncSession(session: Session | null) {
  if (refreshing) return;
  // Sign-out / failed refresh clears the token; otherwise never go back to an older token.
  if (!session?.accessToken || session.error || (session.accessTokenExpires ?? 0) >= expiresAt) remember(session);
}

/** Asks the server to refresh even though the token looks valid (it was just rejected with 401). */
async function forceRefresh(): Promise<Session | null> {
  const res = await fetch("/api/auth/session", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ csrfToken: await getCsrfToken(), data: { forceRefresh: true } }),
  });
  return res.ok ? ((await res.json()) as Session) : null;
}

/** Starts a refresh, or joins the one already running. */
function refresh(force: boolean): Promise<string | null> {
  // A plain session read also refreshes on the server when the access token has expired.
  refreshing ??= (force ? forceRefresh() : getSession())
    .then(remember, () => null)
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
}

async function currentToken() {
  if (refreshing) return refreshing; // someone is already refreshing: wait for it
  if (accessToken && Date.now() < expiresAt - EXPIRY_MARGIN_MS) return accessToken;
  return refresh(false); // no token yet, or it's about to expire
}

const send = (input: RequestInfo | URL, init: RequestInit, token: string | null) => {
  const headers = new Headers(init.headers);
  if (token) headers.set("Authorization", `Bearer ${token}`);
  return fetch(input, { ...init, headers });
};

/** Use for calls to protected API routes. Request bodies must be re-sendable (string/FormData), not streams. */
export async function apiFetch(input: RequestInfo | URL, init: RequestInit = {}) {
  const token = await currentToken();
  const response = await send(input, init, token);
  if (response.status !== 401 || !token) return response;

  // 401 with a token: if another request already refreshed, reuse its token; otherwise refresh (shared).
  const fresh = accessToken && accessToken !== token ? accessToken : await refresh(true);
  if (!fresh) {
    endExpiredSession(); // refresh token expired or revoked
    return response;
  }
  return send(input, init, fresh);
}
