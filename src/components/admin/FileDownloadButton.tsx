"use client";

import { useState } from "react";
import { FiDownload } from "react-icons/fi";
import { apiFetch } from "@/lib/auth/api-client";

// Asks the API for a short-lived download link (needs the access token), then opens it.
const FileDownloadButton = ({ href, label, failed }: { href: string; label: string; failed: string }) => {
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  async function download() {
    setState("busy");
    const res = await apiFetch(href).catch(() => null);
    const url = res?.ok ? ((await res.json()) as { url: string }).url : null;
    setState(url ? "idle" : "error");
    if (url) window.location.assign(url);
  }
  return (
    <button type="button" onClick={download} disabled={state === "busy"} title={state === "error" ? failed : label}
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-medium hover:bg-slate-100 ${state === "error" ? "text-red-600" : "text-brand"}`}>
      <FiDownload aria-hidden /> {state === "error" ? failed : label}
    </button>
  );
};

export default FileDownloadButton;
