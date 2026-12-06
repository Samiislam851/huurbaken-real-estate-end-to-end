"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Dictionary } from "@/i18n/dictionary-type";
import { apiFetch } from "@/lib/auth/api-client";

type Errors = Dictionary["admin"]["errors"];

/**
 * Calls an admin API route with the access token (silently refreshed when needed),
 * re-renders the server components on success and turns error codes into translated messages.
 */
export function useAdminAction(errors: Errors) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const run = async (url: string, method: "POST" | "PATCH", body: unknown) => {
    setPending(true);
    setError(null);
    try {
      const res = await apiFetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) {
        const code = ((await res.json().catch(() => ({}))) as { error?: string }).error;
        setError(code && code in errors ? errors[code as keyof Errors] : errors.server_error);
        return false;
      }
      router.refresh();
      return true;
    } catch {
      setError(errors.server_error);
      return false;
    } finally {
      setPending(false);
    }
  };

  return { run, pending, error, setError };
}
