import "server-only";
import { redirect } from "next/navigation";
import type { Locale } from "@/i18n/config";
import { canAny, type Permission } from "@/lib/auth/permissions";
import { getActor } from "@/server/auth/session";

/**
 * Server-side check for an admin page. Re-reads the user from the database (active, current permissions).
 * - not signed in / blocked → redirect to login (back to `path` afterwards)
 * - signed in without any of `required` → { actor, allowed: false } (render <Forbidden />)
 */
export async function requireAdmin(locale: Locale, path: string, required: readonly Permission[]) {
  const actor = await getActor();
  if (!actor) redirect(`/${locale}/login?callbackUrl=${encodeURIComponent(`/${locale}${path}`)}`);
  return { actor, allowed: canAny(actor.permissions, required) };
}
