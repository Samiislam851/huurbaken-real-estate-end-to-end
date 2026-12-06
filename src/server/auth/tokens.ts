import "server-only";
import { randomUUID } from "node:crypto";
import { SignJWT, jwtVerify } from "jose";
import { isRole, type Role } from "@/lib/auth/roles";

// Access token: short-lived, sent as "Authorization: Bearer …" to API routes.
// Refresh token: long-lived, only ever stored inside NextAuth's encrypted HttpOnly cookie.
// Separate secrets and audiences, so one can never be used as the other.

const ISSUER = "huurbaken";
const ACCESS_AUDIENCE = "huurbaken:api";
const REFRESH_AUDIENCE = "huurbaken:refresh";

/** Seconds. Override with AUTH_ACCESS_TOKEN_TTL (e.g. 20 to test the refresh flow). */
export const ACCESS_TOKEN_TTL = Number(process.env.AUTH_ACCESS_TOKEN_TTL) || 15 * 60;
/** Seconds. Also the longest anyone stays signed in without logging in again. */
export const REFRESH_TOKEN_TTL = 7 * 24 * 60 * 60;

const secret = (name: "AUTH_ACCESS_TOKEN_SECRET" | "AUTH_REFRESH_TOKEN_SECRET") => {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return new TextEncoder().encode(value);
};

export async function signAccessToken(user: { id: string; role: Role }) {
  const expiresAt = Date.now() + ACCESS_TOKEN_TTL * 1000;
  const token = await new SignJWT({ role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setJti(randomUUID()) // unique even when issued twice in the same second
    .setIssuer(ISSUER)
    .setAudience(ACCESS_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(Math.floor(expiresAt / 1000))
    .sign(secret("AUTH_ACCESS_TOKEN_SECRET"));
  return { token, expiresAt };
}

/** The user behind a valid access token, or null (expired, tampered, wrong audience…). */
export async function verifyAccessToken(token: string): Promise<{ id: string; role: Role } | null> {
  try {
    const { payload } = await jwtVerify(token, secret("AUTH_ACCESS_TOKEN_SECRET"), {
      issuer: ISSUER,
      audience: ACCESS_AUDIENCE,
      algorithms: ["HS256"],
    });
    return payload.sub && isRole(payload.role) ? { id: payload.sub, role: payload.role } : null;
  } catch {
    return null;
  }
}

export const signRefreshToken = (userId: string) =>
  new SignJWT({})
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(userId)
    .setJti(randomUUID())
    .setIssuer(ISSUER)
    .setAudience(REFRESH_AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${REFRESH_TOKEN_TTL}s`)
    .sign(secret("AUTH_REFRESH_TOKEN_SECRET"));

/** The user id behind a valid refresh token, or null. */
export async function verifyRefreshToken(token: string): Promise<string | null> {
  try {
    const { payload } = await jwtVerify(token, secret("AUTH_REFRESH_TOKEN_SECRET"), {
      issuer: ISSUER,
      audience: REFRESH_AUDIENCE,
      algorithms: ["HS256"],
    });
    return payload.sub ?? null;
  } catch {
    return null;
  }
}
