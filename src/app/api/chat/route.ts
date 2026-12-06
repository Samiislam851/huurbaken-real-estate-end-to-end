import { NextResponse } from "next/server";
import { chatMessageSchema } from "@/lib/chat";
import { chatReplyStream } from "@/server/chat";

// Accepts a visitor's message and streams the reply as server-sent events. TODO: rate limiting.
export async function POST(request: Request) {
  const parsed = chatMessageSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_message" }, { status: 400 });
  return new Response(chatReplyStream(parsed.data.lang), {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" },
  });
}
