import { z } from "zod";
import { locales } from "@/i18n/config";
import { needsUnitCount, postalCodePattern, propertyTypes, rentalStatuses } from "./eligibility";
import { fileCategories, type FileCategory } from "./uploads";

// Property submission form: one schema per step (browser, instant feedback) and the full payload
// (re-validated by POST /api/leads). Field names follow the plan's "Suggested fields".

const optionalInt = (max: number) => z.number().int().min(0).max(max).optional();
const optionalMoney = z.number().min(0).max(1_000_000_000).optional();

export const stepSchemas = {
  property: z.object({
    propertyType: z.enum(propertyTypes),
    addressLine: z.string().trim().min(3).max(200),
    postalCode: z.string().trim().regex(postalCodePattern),
    city: z.string().trim().min(2).max(100),
  }),
  rental: z.object({
    rentalStatus: z.enum(rentalStatuses),
    tenantCount: optionalInt(10_000),
    unitCount: z.number().int().min(1).max(10_000).optional(),
  }),
  info: z.object({
    estimatedValue: optionalMoney,
    askingPrice: optionalMoney,
    message: z.string().trim().max(5000).optional(),
  }),
  files: z.object({
    files: z
      .array(z.object({ category: z.enum(["PHOTO", "DOCUMENT", "OTHER"]), key: z.string().max(300), fileName: z.string().trim().min(1).max(200) }))
      .max(40)
      .refine((files) => (Object.keys(fileCategories) as FileCategory[]).every((c) => files.filter((f) => f.category === c).length <= fileCategories[c].maxFiles)),
  }),
  owner: z.object({
    name: z.string().trim().min(1).max(100),
    phone: z.string().trim().min(6).max(30).regex(/^[+\d][\d\s()/-]*$/),
    consent: z.literal(true),
  }),
} as const;
export type FormStep = keyof typeof stepSchemas;
export const formSteps = Object.keys(stepSchemas) as FormStep[];

export const leadSubmissionSchema = stepSchemas.property
  .extend(stepSchemas.rental.shape)
  .extend(stepSchemas.info.shape)
  .extend(stepSchemas.files.shape)
  .extend(stepSchemas.owner.shape)
  .extend({
    language: z.enum(locales),
    website: z.string().max(0).optional(), // honeypot: real people never fill this hidden field
  })
  // Buildings and portfolios need a unit count; houses and apartments are one unit.
  .refine((d) => !needsUnitCount(d.propertyType) || d.unitCount !== undefined, { path: ["unitCount"] });
export type LeadSubmission = z.infer<typeof leadSubmissionSchema>;
