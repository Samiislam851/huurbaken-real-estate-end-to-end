import { NextResponse } from "next/server";
import { uploadRequestSchema } from "@/lib/uploads";
import { authenticate } from "@/server/auth/api-auth";
import { startUpload } from "@/server/uploads";

// Returns a short-lived presigned URL for uploading ONE file directly to object storage.
// Type and size (max 5 MB) are checked here and again on submit (verifyUpload).
// TODO: rate-limit per account and IP.
export async function POST(request: Request) {
  const auth = await authenticate(request, ["lead.create.own"]);
  if (!auth.ok) return auth.response;

  const parsed = uploadRequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_file" }, { status: 400 });

  return NextResponse.json(await startUpload(auth.user.id, parsed.data), { status: 201 });
}
