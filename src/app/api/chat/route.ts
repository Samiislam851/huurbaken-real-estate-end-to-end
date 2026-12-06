import { NextResponse } from "next/server";
import { chatMessageSchema } from "@/lib/chat";
import en from "@/i18n/dictionaries/en";
import nl from "@/i18n/dictionaries/nl";

const replies = { en: en.chat.underConstruction, nl: nl.chat.underConstruction };
const wordDelayMs = 70;

// Accepts a visitor's message and streams a placeholder reply word by word as server-sent events.
// TODO: store/forward the message, replace the reply with the real chatbot, add rate limiting.
export async function POST(request: Request) {
  const parsed = chatMessageSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "invalid_message" }, { status: 400 });

  const words = replies[parsed.data.lang].split(/(?<= )/); // keeps the trailing space on each word
  const encoder = new TextEncoder();
  let cancelled = false;
  const stream = new ReadableStream({
    async start(controller) {
      for (const word of words) {
        if (cancelled) return;
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(word)}\n\n`));
        await new Promise((r) => setTimeout(r, wordDelayMs));
      }
      controller.close();
    },
    cancel() { cancelled = true; },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/event-stream", "Cache-Control": "no-cache, no-transform", Connection: "keep-alive" },
  });
}
