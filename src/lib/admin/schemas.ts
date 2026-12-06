import { z } from "zod";
import { ROLES } from "@/lib/auth/roles";

// Shared by the admin UI (forms) and the admin API routes (server-side validation).

/** Must match the LeadStatus enum in prisma/schema.prisma (in workflow order). */
export const LEAD_STATUSES = ["NEW", "CONTACTED", "UNDER_REVIEW", "QUALIFIED", "NOT_QUALIFIED", "CLOSED"] as const;
export type LeadStatusKey = (typeof LEAD_STATUSES)[number];

export const isLeadStatus = (value: unknown): value is LeadStatusKey =>
  typeof value === "string" && (LEAD_STATUSES as readonly string[]).includes(value);

export const updateLeadSchema = z
  .object({
    status: z.enum(LEAD_STATUSES).optional(),
    /** null = unassign */
    assignedToId: z.string().min(1).nullable().optional(),
  })
  .refine((d) => d.status !== undefined || d.assignedToId !== undefined, { message: "Nothing to update" });

export const leadNoteSchema = z.object({ body: z.string().trim().min(1).max(4000) });

export const createStaffSchema = z.object({
  name: z.string().trim().min(1).max(100),
  email: z.string().trim().toLowerCase().pipe(z.email()),
  password: z.string().min(8).max(128),
  roleKey: z.enum(ROLES),
});

export const updateUserSchema = z
  .object({ roleKey: z.enum(ROLES).optional(), isActive: z.boolean().optional() })
  .refine((d) => d.roleKey !== undefined || d.isActive !== undefined, { message: "Nothing to update" });

export const PAGE_SIZE = 20;
