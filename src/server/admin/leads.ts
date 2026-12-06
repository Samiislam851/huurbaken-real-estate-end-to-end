import "server-only";
import type { Prisma } from "@/generated/prisma/client";
import { PAGE_SIZE, type LeadStatusKey } from "@/lib/admin/schemas";
import { ADMIN_AREA, can, canAny } from "@/lib/auth/permissions";
import type { PublicUser } from "@/server/auth/user-store";
import { prisma } from "@/server/prisma";
import { AdminError } from "./errors";

// Every lead query goes through `scope()`, so staff can only ever see the leads they may see:
// lead.read.all → every lead, lead.read.assigned → only leads assigned to them.

type Actor = Pick<PublicUser, "id" | "permissions">;

/** The leads this actor may see, or null when they may see none. */
export function scope(actor: Actor): Prisma.LeadWhereInput | null {
  if (can(actor.permissions, "lead.read.all")) return {};
  if (can(actor.permissions, "lead.read.assigned")) return { assignedToId: actor.id };
  return null;
}

const listSelect = {
  id: true,
  reference: true,
  status: true,
  submittedAt: true,
  property: {
    select: { type: true, addressLine: true, postalCode: true, city: true, owner: { select: { name: true, email: true } } },
  },
  assignedTo: { select: { id: true, name: true } },
} as const;

export type LeadListItem = Prisma.LeadGetPayload<{ select: typeof listSelect }>;

export async function listLeads(actor: Actor, { status, q, page }: { status?: LeadStatusKey; q?: string; page: number }) {
  const base = scope(actor);
  if (!base) return { items: [] as LeadListItem[], total: 0, counts: {} as Partial<Record<LeadStatusKey, number>> };

  const search = q?.trim();
  const where: Prisma.LeadWhereInput = {
    AND: [
      base,
      search
        ? {
            OR: [
              { reference: { contains: search, mode: "insensitive" } },
              { property: { city: { contains: search, mode: "insensitive" } } },
              { property: { addressLine: { contains: search, mode: "insensitive" } } },
              { property: { postalCode: { contains: search } } },
              { property: { owner: { name: { contains: search, mode: "insensitive" } } } },
              { property: { owner: { email: { contains: search, mode: "insensitive" } } } },
            ],
          }
        : {},
    ],
  };

  const [items, total, grouped] = await Promise.all([
    prisma.lead.findMany({
      where: status ? { AND: [where, { status }] } : where,
      select: listSelect,
      orderBy: { submittedAt: "desc" },
      take: PAGE_SIZE,
      skip: (page - 1) * PAGE_SIZE,
    }),
    prisma.lead.count({ where: status ? { AND: [where, { status }] } : where }),
    prisma.lead.groupBy({ by: ["status"], where, _count: { _all: true } }),
  ]);

  const counts = Object.fromEntries(grouped.map((g) => [g.status, g._count._all])) as Partial<Record<LeadStatusKey, number>>;
  return { items, total, counts };
}

export async function getLead(actor: Actor, id: string) {
  const base = scope(actor);
  if (!base) return null;
  return prisma.lead.findFirst({
    where: { AND: [base, { id }] },
    include: {
      property: { include: { owner: { select: { id: true, name: true, email: true, phone: true, createdAt: true } } } },
      assignedTo: { select: { id: true, name: true } },
      notes: { orderBy: { createdAt: "desc" }, include: { author: { select: { name: true } } } },
      statusChanges: { orderBy: { createdAt: "desc" }, include: { changedBy: { select: { name: true } } } },
      consents: { select: { type: true, policyVersion: true, givenAt: true, withdrawnAt: true } },
      files: { orderBy: [{ category: "asc" }, { createdAt: "asc" }], select: { id: true, category: true, fileName: true, sizeBytes: true, storageKey: true } },
    },
  });
}

export async function dashboardStats(actor: Actor) {
  const base = scope(actor);
  const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
  const [grouped, newThisWeek, recent, owners, staff] = await Promise.all([
    base ? prisma.lead.groupBy({ by: ["status"], where: base, _count: { _all: true } }) : Promise.resolve([]),
    base ? prisma.lead.count({ where: { AND: [base, { submittedAt: { gte: weekAgo } }] } }) : Promise.resolve(0),
    base
      ? prisma.lead.findMany({ where: base, select: listSelect, orderBy: { submittedAt: "desc" }, take: 6 })
      : Promise.resolve([] as LeadListItem[]),
    can(actor.permissions, "user.manage") ? prisma.user.count({ where: { role: { key: "OWNER" } } }) : Promise.resolve(null),
    can(actor.permissions, "user.manage")
      ? prisma.user.count({ where: { isActive: true, role: { key: { not: "OWNER" } } } })
      : Promise.resolve(null),
  ]);
  const counts = Object.fromEntries(grouped.map((g) => [g.status, g._count._all])) as Partial<Record<LeadStatusKey, number>>;
  const total = Object.values(counts).reduce((sum, n) => sum + (n ?? 0), 0);
  return { counts, total, newThisWeek, recent, owners, staff };
}

/** Active users who can work on leads — the choices for "Assign to". */
export const listAssignees = () =>
  prisma.user.findMany({
    where: {
      isActive: true,
      role: { permissions: { some: { permission: { key: { in: ["lead.read.all", "lead.read.assigned"] } } } } },
    },
    select: { id: true, name: true, role: { select: { key: true } } },
    orderBy: { name: "asc" },
  });

/** Changes status and/or assignee, checking the specific permission for each change. */
export async function updateLead(
  actor: Actor,
  id: string,
  change: { status?: LeadStatusKey; assignedToId?: string | null },
) {
  const lead = await getLead(actor, id);
  if (!lead) throw new AdminError(404, "not_found");

  if (change.status !== undefined && change.status !== lead.status) {
    const mayUpdate =
      can(actor.permissions, "lead.update.all") ||
      (can(actor.permissions, "lead.update.assigned") && lead.assignedToId === actor.id);
    if (!mayUpdate) throw new AdminError(403, "forbidden");
  }

  if (change.assignedToId !== undefined && change.assignedToId !== lead.assignedToId) {
    if (!can(actor.permissions, "lead.assign")) throw new AdminError(403, "forbidden");
    if (change.assignedToId) {
      const assignee = await prisma.user.findFirst({
        where: {
          id: change.assignedToId,
          isActive: true,
          role: { permissions: { some: { permission: { key: { in: [...ADMIN_AREA] } } } } },
        },
        select: { id: true },
      });
      if (!assignee) throw new AdminError(400, "not_assignable");
    }
  }

  const statusChanged = change.status !== undefined && change.status !== lead.status;
  // Status and its history row are written together (see the comment on Lead.status in the schema).
  await prisma.$transaction([
    prisma.lead.update({
      where: { id },
      data: {
        ...(statusChanged ? { status: change.status } : {}),
        ...(change.assignedToId !== undefined ? { assignedToId: change.assignedToId } : {}),
      },
    }),
    ...(statusChanged
      ? [
          prisma.leadStatusChange.create({
            data: { leadId: id, changedById: actor.id, fromStatus: lead.status, toStatus: change.status! },
          }),
        ]
      : []),
  ]);
}

export async function addLeadNote(actor: Actor, id: string, body: string) {
  if (!can(actor.permissions, "lead.note.create")) throw new AdminError(403, "forbidden");
  const lead = await getLead(actor, id);
  if (!lead) throw new AdminError(404, "not_found");
  await prisma.leadNote.create({ data: { leadId: id, authorId: actor.id, body } });
}

export const canOpenAdmin = (actor: Actor | null) => !!actor && canAny(actor.permissions, ADMIN_AREA);
