"use client";

import { useState, type FormEvent } from "react";
import { IoChatbubbleEllipses, IoClose, IoSend } from "react-icons/io5";
import { chatEndpoint, readSse } from "@/lib/chat";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionary-type";

type Message = { from: "user" | "bot"; text: string };

const ChatHead = ({ locale, t }: { locale: Locale; t: Dictionary["chat"] }) => {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");

  async function send(e: FormEvent) {
    e.preventDefault();
    const message = text.trim();
    if (!message || status === "sending") return;
    setStatus("sending");
    const res = await fetch(chatEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message, lang: locale }) }).catch(() => null);
    if (!res?.ok) return setStatus("error");
    setMessages((m) => [...m, { from: "user", text: message }, { from: "bot", text: "" }]);
    setText("");
    try {
      // Append each streamed word to the bot bubble that was just added.
      for await (const word of readSse(res)) setMessages((m) => [...m.slice(0, -1), { from: "bot", text: m[m.length - 1].text + word }]);
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-[1000] flex flex-col items-end gap-3">
      {open && (
        <form onSubmit={send} className="w-[min(20rem,calc(100vw-2.5rem))] rounded-2xl bg-white shadow-2xl overflow-hidden">
          <p className="bg-brand text-white font-semibold px-4 py-3">{t.title}</p>
          <ul data-lenis-prevent aria-live="polite" className="h-64 overflow-y-auto p-3 flex flex-col gap-2 bg-brandPale">
            {messages.length === 0 && <li className="text-sm text-gray-500">{t.intro}</li>}
            {messages.map((m, i) => <li key={i} className={`max-w-[85%] rounded-xl px-3 py-2 text-sm whitespace-pre-wrap break-words ${m.from === "user" ? "self-end bg-brandLight text-white" : "self-start bg-white text-brandDark"}`}>{m.text || "…"}</li>)}
          </ul>
          {status === "error" && <p role="alert" className="px-3 pt-2 text-xs text-red-600">{t.error}</p>}
          <div className="flex items-center gap-2 p-3">
            <input value={text} onChange={(e) => setText(e.target.value)} maxLength={2000} placeholder={t.placeholder} aria-label={t.placeholder} className="input input-bordered input-sm flex-1" />
            <button type="submit" aria-label={t.send} disabled={!text.trim() || status === "sending"} className="btn btn-sm btn-circle bg-brand hover:bg-brandDark text-white border-none"><IoSend /></button>
          </div>
        </form>
      )}
      <button type="button" onClick={() => setOpen((o) => !o)} aria-label={open ? t.close : t.open} aria-expanded={open} className="size-14 rounded-full bg-brand hover:bg-brandDark text-white text-2xl shadow-xl grid place-items-center transition-colors">
        {open ? <IoClose /> : <IoChatbubbleEllipses />}
      </button>
    </div>
  );
};

export default ChatHead;
