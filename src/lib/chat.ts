import { z } from "zod";
import { defaultLocale, locales } from "@/i18n/config";

// Shared by the chat endpoint and the chat head.
export const chatEndpoint = "/api/chat";
export const chatMessageSchema = z.object({
  message: z.string().trim().min(1).max(2000),
  lang: z.enum(locales).default(defaultLocale),
});

/** Yields each `data:` payload of a server-sent event stream read with fetch (EventSource can't POST). */
export async function* readSse(res: Response) {
  const reader = res.body!.pipeThrough(new TextDecoderStream()).getReader();
  let buffer = "";
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return;
    const events = (buffer += value).split("\n\n");
    buffer = events.pop()!;
    for (const e of events) if (e.startsWith("data: ")) yield JSON.parse(e.slice(6)) as string;
  }
}
