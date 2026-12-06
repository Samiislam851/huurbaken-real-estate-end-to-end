import "server-only";
import type { Locale } from "@/i18n/config";
import en from "@/i18n/dictionaries/en";
import nl from "@/i18n/dictionaries/nl";

// Placeholder reply until the real chatbot exists. TODO: store/forward the message.
const replies: Record<Locale, string> = { en: en.chat.underConstruction, nl: nl.chat.underConstruction };
const wordDelayMs = 70;

/** Streams the reply word by word as server-sent events (`data: "<word>"`). */
export function chatReplyStream(lang: Locale) {
  const words = replies[lang].split(/(?<= )/); // keeps the trailing space on each word
  const encoder = new TextEncoder();
  let cancelled = false;
  return new ReadableStream({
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
}
