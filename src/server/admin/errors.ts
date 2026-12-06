import "server-only";
import { NextResponse } from "next/server";

/** Error codes the admin UI translates (see `admin.errors` in the dictionaries). */
export type AdminErrorCode =
  | "not_found"
  | "forbidden"
  | "not_assignable"
  | "unknown_role"
  | "email_taken"
  | "self_change"
  | "last_admin"
  | "invalid_input";

/** A refused admin action with the HTTP status to answer with. */
export class AdminError extends Error {
  constructor(
    public status: 400 | 403 | 404,
    public code: AdminErrorCode,
  ) {
    super(code);
  }
}

/** Turns an AdminError into a JSON response; anything else is a 500 (and is logged). */
export function adminErrorResponse(error: unknown) {
  if (error instanceof AdminError) return NextResponse.json({ error: error.code }, { status: error.status });
  console.error("Admin action failed", error);
  return NextResponse.json({ error: "server_error" }, { status: 500 });
}
