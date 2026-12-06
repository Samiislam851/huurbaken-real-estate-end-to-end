import { NextResponse } from "next/server";
import { registerSchema } from "@/lib/auth/schemas";
import { createUser } from "@/server/auth/user-store";

// Creates an account with the default role. The client signs in with NextAuth right after a 201.
// Invalid input and an already-registered email get the same response, so the endpoint
// doesn't directly confirm which emails have accounts.
// TODO (before real users): rate-limit this endpoint per IP.
export async function POST(request: Request) {
  const parsed = registerSchema.safeParse(await request.json().catch(() => null));
  const user = parsed.success ? await createUser(parsed.data) : null;

  if (!user) return NextResponse.json({ error: "registration_failed" }, { status: 400 });
  return NextResponse.json({ ok: true }, { status: 201 });
}
