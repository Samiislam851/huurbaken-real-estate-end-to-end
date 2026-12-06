import { z } from "zod";

// Upload rules for the submission form's "Photos and files" step. Shared: the browser uses them
// for instant feedback, the server enforces them (src/server/uploads.ts).

export const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB per file

const PDF = "application/pdf";
const IMAGES = ["image/jpeg", "image/png", "image/webp", "image/heic"];
const OFFICE = [
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document", // .docx
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
];

export const fileCategories = {
  PHOTO: { types: IMAGES, maxFiles: 20 },
  DOCUMENT: { types: [PDF], maxFiles: 10 },
  OTHER: { types: [PDF, ...IMAGES, ...OFFICE, "text/csv", "text/plain"], maxFiles: 10 },
} as const;
export type FileCategory = keyof typeof fileCategories;

export const uploadRequestSchema = z
  .object({
    category: z.enum(["PHOTO", "DOCUMENT", "OTHER"]),
    contentType: z.string(),
    size: z.number().int().min(1).max(MAX_FILE_BYTES),
    fileName: z.string().trim().min(1).max(200),
  })
  .refine((r) => (fileCategories[r.category].types as readonly string[]).includes(r.contentType), { path: ["contentType"] });
export type UploadRequest = z.infer<typeof uploadRequestSchema>;

// A file's first bytes must match its declared type (names and browser-reported types can lie).
const text = (b: Uint8Array, from: number, to: number) => String.fromCharCode(...b.subarray(from, to));
const zip = (b: Uint8Array) => text(b, 0, 4) === "PK\x03\x04"; // .docx / .xlsx containers
const signatures: Record<string, (b: Uint8Array) => boolean> = {
  [PDF]: (b) => text(b, 0, 5) === "%PDF-",
  "image/jpeg": (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff,
  "image/png": (b) => text(b, 1, 4) === "PNG",
  "image/webp": (b) => text(b, 0, 4) === "RIFF" && text(b, 8, 12) === "WEBP",
  "image/heic": (b) => text(b, 4, 8) === "ftyp",
  [OFFICE[0]]: zip,
  [OFFICE[1]]: zip,
  "text/csv": (b) => !b.includes(0),
  "text/plain": (b) => !b.includes(0),
};
export const matchesSignature = (contentType: string, firstBytes: Uint8Array) => !!signatures[contentType]?.(firstBytes);

/** File name safe to store and show: no paths, control characters or odd symbols. */
export const cleanFileName = (name: string) =>
  name.split(/[\\/]/).pop()!.replace(/[^\p{L}\p{N}._ -]/gu, "_").slice(0, 200) || "file";
