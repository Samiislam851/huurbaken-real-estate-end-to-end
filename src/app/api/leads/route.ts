import { NextResponse } from "next/server";
import { leadSubmissionSchema } from "@/lib/leads";
import { authenticate } from "@/server/auth/api-auth";
import { createLead, LeadError } from "@/server/leads";

// Submit a property inquiry. Owner = the verified session user, never a value from the request.
export async function POST(request: Request) {
  const auth = await authenticate(request, ["lead.create.own"]);
  if (!auth.ok) return auth.response;

  const parsed = leadSubmissionSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_input" }, { status: 400 });

  try {
    return NextResponse.json(await createLead(auth.user.id, parsed.data), { status: 201 });
  } catch (error) {
    if (error instanceof LeadError) return NextResponse.json({ error: error.code }, { status: error.status });
    console.error("Lead submission failed", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
