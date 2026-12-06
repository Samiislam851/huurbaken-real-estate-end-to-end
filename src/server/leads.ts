import "server-only";
import type { LeadSubmission } from "@/lib/leads";
import { cleanFileName } from "@/lib/uploads";
import { prisma } from "./prisma";
import { verifyUpload } from "./uploads";

// Owner submissions (POST /api/leads). The owner always comes from the verified session.

/** Matches "Last updated" on the privacy page; recorded with every consent. */
const PRIVACY_POLICY_VERSION = "2026-12-06";
/** Per-account limit (plan §3: rate limiting). TODO: also limit per IP. */
const MAX_LEADS_PER_DAY = 5;

export class LeadError extends Error {
  constructor(public status: 400 | 429, public code: "invalid_file" | "too_many") {
    super(code);
  }
}

export async function createLead(ownerId: string, input: LeadSubmission) {
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000);
  const recent = await prisma.lead.count({ where: { property: { ownerId }, submittedAt: { gte: since } } });
  if (recent >= MAX_LEADS_PER_DAY) throw new LeadError(429, "too_many");

  // Every file must be this owner's own upload and really be the type it claims (checked in storage).
  const files = await Promise.all(
    input.files.map(async (f) => {
      const checked = await verifyUpload(ownerId, f.category, f.key);
      if (!checked) throw new LeadError(400, "invalid_file");
      return { ...checked, category: f.category, fileName: cleanFileName(f.fileName) };
    }),
  );

  const lead = await prisma.$transaction(async (tx) => {
    // Step 5 confirms or updates the account, so contact details live in one place.
    await tx.user.update({ where: { id: ownerId }, data: { name: input.name, phone: input.phone, locale: input.language } });

    // Same owner + address = same property (unique index); a resubmission reuses it.
    const address = { ownerId, country: "DE", postalCode: input.postalCode, addressLine: input.addressLine.replace(/\s+/g, " ") };
    const property = await tx.property.upsert({
      where: { ownerId_country_postalCode_addressLine: address },
      create: { ...address, type: input.propertyType, city: input.city, unitCount: input.unitCount ?? 1 },
      update: { type: input.propertyType, city: input.city, unitCount: input.unitCount ?? 1 },
    });

    const [{ n }] = await tx.$queryRaw<{ n: bigint }[]>`SELECT nextval('lead_reference_seq') AS n`;
    const reference = `HB-${new Date().getFullYear()}-${String(n).padStart(5, "0")}`;
    const recipient = process.env.LEAD_NOTIFICATION_EMAIL;

    return tx.lead.create({
      data: {
        reference,
        propertyId: property.id,
        rentalStatus: input.rentalStatus,
        tenantCount: input.tenantCount,
        estimatedValue: input.estimatedValue,
        askingPrice: input.askingPrice,
        message: input.message || null,
        language: input.language,
        consents: { create: { userId: ownerId, type: "PRIVACY_POLICY", policyVersion: PRIVACY_POLICY_VERSION } },
        statusChanges: { create: { changedById: ownerId, toStatus: "NEW" } },
        files: { create: files.map((f) => ({ uploadedById: ownerId, category: f.category, storageKey: f.key, fileName: f.fileName, contentType: f.contentType, sizeBytes: f.size })) },
        // Stored with the lead; the email is sent afterwards, and a failure never loses the lead.
        // TODO: send it once an email provider is configured.
        notifications: recipient ? { create: { recipient } } : undefined,
      },
      select: { id: true, reference: true },
    });
  });

  return lead;
}

// ── Owner's own leads ("My properties", /api/me/leads) ─────────────────────────────────────────
// Every query filters by property.ownerId = the session user's id (never an id from the browser),
// so an owner can't reach another owner's lead (IDOR). Staff-only data (notes, assignee, storage
// keys) is never selected here.

const ownLeadListSelect = {
  id: true,
  reference: true,
  status: true,
  submittedAt: true,
  property: { select: { type: true, addressLine: true, postalCode: true, city: true } },
  _count: { select: { files: true } },
} as const;

export const listOwnLeads = (ownerId: string) =>
  prisma.lead.findMany({ where: { property: { ownerId } }, select: ownLeadListSelect, orderBy: { submittedAt: "desc" } });

export async function getOwnLead(ownerId: string, id: string) {
  const lead = await prisma.lead.findFirst({
    where: { id, property: { ownerId } },
    select: {
      id: true,
      reference: true,
      status: true,
      submittedAt: true,
      rentalStatus: true,
      tenantCount: true,
      estimatedValue: true,
      askingPrice: true,
      message: true,
      property: { select: { type: true, addressLine: true, postalCode: true, city: true, unitCount: true } },
      statusChanges: { orderBy: { createdAt: "asc" }, select: { toStatus: true, createdAt: true } },
      files: { orderBy: [{ category: "asc" }, { createdAt: "asc" }], select: { id: true, category: true, fileName: true, sizeBytes: true } },
    },
  });
  if (!lead) return null;
  // Decimal → string, so the result is plain JSON for the API and client components.
  return { ...lead, estimatedValue: lead.estimatedValue?.toString() ?? null, askingPrice: lead.askingPrice?.toString() ?? null };
}

export type OwnLeadListItem = Awaited<ReturnType<typeof listOwnLeads>>[number];
export type OwnLead = NonNullable<Awaited<ReturnType<typeof getOwnLead>>>;

/** Storage key of one of the owner's own files, or null. Used only to sign a download link. */
export const findOwnFileKey = (ownerId: string, leadId: string, fileId: string) =>
  prisma.leadFile.findFirst({
    where: { id: fileId, leadId, lead: { property: { ownerId } } },
    select: { storageKey: true, fileName: true },
  });
