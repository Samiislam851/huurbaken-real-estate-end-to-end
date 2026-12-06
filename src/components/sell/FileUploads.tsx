"use client";

import { useRef, type Dispatch, type SetStateAction } from "react";
import { FiFile, FiImage, FiPaperclip, FiX } from "react-icons/fi";
import type { Dictionary } from "@/i18n/dictionary-type";
import { apiFetch } from "@/lib/auth/api-client";
import { fileCategories, MAX_FILE_BYTES, type FileCategory } from "@/lib/uploads";

export interface UploadItem {
  id: string;
  category: FileCategory;
  fileName: string;
  size: number;
  progress: number; // 0–100
  status: "uploading" | "done" | "error";
  error?: string;
  key?: string; // storage key once uploaded
}

// Browsers report some types inconsistently (HEIC, CSV on Windows), so the extension decides.
const typeByExtension: Record<string, string> = {
  jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", webp: "image/webp", heic: "image/heic",
  pdf: "application/pdf", csv: "text/csv", txt: "text/plain",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
};
const extensionsFor = (types: readonly string[]) =>
  Object.entries(typeByExtension).filter(([, type]) => types.includes(type)).map(([ext]) => `.${ext}`).join(",");
const icons = { PHOTO: FiImage, DOCUMENT: FiFile, OTHER: FiPaperclip };
const formatSize = (bytes: number) => (bytes < 1024 * 1024 ? `${Math.ceil(bytes / 1024)} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`);

/** PUT with upload progress (fetch can't report it). */
function put(url: string, file: File, contentType: string, onProgress: (p: number) => void) {
  return new Promise<boolean>((resolve) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.setRequestHeader("Content-Type", contentType);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => resolve(xhr.status >= 200 && xhr.status < 300);
    xhr.onerror = () => resolve(false);
    xhr.send(file);
  });
}

// Step 4: optional photos, documents and other files, uploaded directly to private storage.
const FileUploads = ({ t, items, setItems }: { t: Dictionary["sellPage"]["files"]; items: UploadItem[]; setItems: Dispatch<SetStateAction<UploadItem[]>> }) => {
  const inputs = useRef<Partial<Record<FileCategory, HTMLInputElement | null>>>({});
  const update = (id: string, patch: Partial<UploadItem>) => setItems((all) => all.map((i) => (i.id === id ? { ...i, ...patch } : i)));

  async function upload(category: FileCategory, file: File, alreadyThere: number) {
    const id = crypto.randomUUID();
    const contentType = typeByExtension[file.name.split(".").pop()?.toLowerCase() ?? ""] ?? file.type;
    const rule = fileCategories[category];
    const error = alreadyThere >= rule.maxFiles ? t.tooMany
      : !(rule.types as readonly string[]).includes(contentType) ? t.wrongType
      : file.size > MAX_FILE_BYTES ? t.tooLarge : undefined;
    setItems((all) => [...all, { id, category, fileName: file.name, size: file.size, progress: 0, status: error ? "error" : "uploading", error }]);
    if (error) return;

    const res = await apiFetch("/api/uploads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ category, contentType, size: file.size, fileName: file.name }),
    }).catch(() => null);
    const target = res?.ok ? ((await res.json()) as { url: string; key: string }) : null;
    const ok = target && (await put(target.url, file, contentType, (progress) => update(id, { progress })));
    update(id, ok ? { status: "done", progress: 100, key: target.key } : { status: "error", error: t.failed });
  }

  return (
    <div className="flex flex-col gap-6">
      <p className="text-sm text-gray-600">{t.intro}</p>
      {(Object.keys(fileCategories) as FileCategory[]).map((category) => {
        const Icon = icons[category];
        const list = items.filter((i) => i.category === category);
        const counted = list.filter((i) => i.status !== "error").length;
        return (
          <section key={category} className="rounded-xl border border-gray-200 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="flex items-center gap-2 font-semibold text-brandDark"><Icon aria-hidden /> {t.categories[category].title}</h3>
                <p className="text-xs text-gray-500">{t.categories[category].hint}</p>
              </div>
              <button type="button" onClick={() => inputs.current[category]?.click()} disabled={counted >= fileCategories[category].maxFiles} className="btn btn-sm btn-outline">{t.add}</button>
              <input
                ref={(el) => { inputs.current[category] = el; }}
                type="file" multiple hidden accept={extensionsFor(fileCategories[category].types)}
                onChange={(e) => {
                  [...(e.target.files ?? [])].forEach((file, i) => void upload(category, file, counted + i));
                  e.target.value = ""; // allow picking the same file again
                }}
              />
            </div>
            {list.length > 0 && (
              <ul className="mt-3 flex flex-col gap-2">
                {list.map((item) => (
                  <li key={item.id} className="rounded-lg bg-brandPale px-3 py-2 text-sm">
                    <div className="flex items-center justify-between gap-3">
                      <span className="truncate">{item.fileName} <span className="text-gray-500">· {formatSize(item.size)}</span></span>
                      <button type="button" aria-label={`${t.remove}: ${item.fileName}`} onClick={() => setItems((all) => all.filter((i) => i.id !== item.id))} className="btn btn-ghost btn-xs"><FiX /></button>
                    </div>
                    {item.status === "uploading" && <progress className="progress progress-info h-1.5 w-full" value={item.progress} max={100} />}
                    {item.status === "error" && <p role="alert" className="text-xs text-red-600">{item.error}</p>}
                  </li>
                ))}
              </ul>
            )}
          </section>
        );
      })}
    </div>
  );
};

export default FileUploads;
