import "server-only";
import { DeleteObjectCommand, GetObjectCommand, HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

// Neon Object Storage (S3-compatible). Private bucket: files are only reachable through
// short-lived presigned URLs. Settings come from AWS_* env vars (see .env.example).

const UPLOAD_URL_TTL = 5 * 60; // seconds
const DOWNLOAD_URL_TTL = 60;

const globalForS3 = globalThis as unknown as { s3?: S3Client };

function env(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

// Created on first use, so builds without storage settings still work.
function client() {
  return (globalForS3.s3 ??= new S3Client({
    endpoint: process.env.AWS_ENDPOINT_URL_S3 ?? env("AWS_ENDPOINT_URL"),
    region: env("AWS_REGION"),
    credentials: { accessKeyId: env("AWS_ACCESS_KEY_ID"), secretAccessKey: env("AWS_SECRET_ACCESS_KEY") },
    forcePathStyle: true, // Neon supports path-style addressing only
    requestChecksumCalculation: "WHEN_REQUIRED", // otherwise presigned PUTs carry an empty-body checksum and fail
  }));
}
// Photos go to the image bucket; documents and other files to the documents bucket.
// The category is part of every key (uploads/{ownerId}/{category}/{uuid}), so the key decides.
const bucketFor = (key: string) => env(key.split("/")[2] === "PHOTO" ? "AWS_S3_BUCKET_IMAGES" : "AWS_S3_BUCKET_DOCUMENTS");

/** URL the browser PUTs one file to; it must send exactly this Content-Type and size. */
export const createUploadUrl = (Key: string, ContentType: string, ContentLength: number) =>
  getSignedUrl(client(), new PutObjectCommand({ Bucket: bucketFor(Key), Key, ContentType, ContentLength }), { expiresIn: UPLOAD_URL_TTL });

/** Download link served as an attachment under its original (cleaned) name. */
export const createDownloadUrl = (Key: string, fileName: string) =>
  getSignedUrl(
    client(),
    new GetObjectCommand({ Bucket: bucketFor(Key), Key, ResponseContentDisposition: `attachment; filename*=UTF-8''${encodeURIComponent(fileName)}` }),
    { expiresIn: DOWNLOAD_URL_TTL },
  );

/** Size and type of a stored object, or null when it doesn't exist. */
export async function headObject(Key: string) {
  const head = await client().send(new HeadObjectCommand({ Bucket: bucketFor(Key), Key })).catch(() => null);
  return head ? { size: head.ContentLength ?? 0, contentType: head.ContentType ?? "" } : null;
}

/** The first bytes of an object, to check its real file type. */
export async function readFirstBytes(Key: string, count = 16) {
  const res = await client().send(new GetObjectCommand({ Bucket: bucketFor(Key), Key, Range: `bytes=0-${count - 1}` }));
  return res.Body ? await res.Body.transformToByteArray() : new Uint8Array();
}

export const deleteObject = (Key: string) => client().send(new DeleteObjectCommand({ Bucket: bucketFor(Key), Key }));

export const uploadUrlTtl = UPLOAD_URL_TTL;
