import "server-only";
import { randomUUID } from "node:crypto";
import { fileCategories, matchesSignature, MAX_FILE_BYTES, type FileCategory, type UploadRequest } from "@/lib/uploads";
import { createUploadUrl, deleteObject, headObject, readFirstBytes, uploadUrlTtl } from "./storage";

// Keys are random and scoped to the owner: uploads/{ownerId}/{category}/{uuid}. The file name is
// never part of the key. Files not linked to a submitted lead are removed by a clean-up job (TODO).
const prefix = (ownerId: string, category: FileCategory) => `uploads/${ownerId}/${category}/`;

/** Presigned upload for one already-validated file request. */
export async function startUpload(ownerId: string, req: UploadRequest) {
  const key = prefix(ownerId, req.category) + randomUUID();
  const url = await createUploadUrl(key, req.contentType, req.size);
  return { key, url, method: "PUT" as const, headers: { "Content-Type": req.contentType }, expiresIn: uploadUrlTtl };
}

/**
 * Call on submit for every key in the form: accepts only the owner's own keys for that category,
 * and re-checks the stored object's size, type and first bytes. A file that fails is deleted.
 */
export async function verifyUpload(ownerId: string, category: FileCategory, key: string) {
  if (!key.startsWith(prefix(ownerId, category)) || key.includes("..")) return null;
  const head = await headObject(key);
  if (!head) return null;
  const ok =
    head.size > 0 &&
    head.size <= MAX_FILE_BYTES &&
    (fileCategories[category].types as readonly string[]).includes(head.contentType) &&
    matchesSignature(head.contentType, await readFirstBytes(key));
  if (!ok) {
    await deleteObject(key).catch(() => {});
    return null;
  }
  return { key, contentType: head.contentType, size: head.size };
}
