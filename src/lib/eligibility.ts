import { z } from "zod";

// Eligibility rules: pure, shared by the check UI (instant result) and a future POST /api/eligibility.
// An indication only — not an offer. Answers are never stored on the server.

// Same values as the Prisma enums, so the answers can prefill the submission form.
export const propertyTypes = ["HOUSE", "APARTMENT", "BUILDING", "PORTFOLIO"] as const;
export const rentalStatuses = ["OCCUPIED", "PARTIALLY_OCCUPIED", "VACANT", "UNKNOWN"] as const;
export type PropertyType = (typeof propertyTypes)[number];

// PLACEHOLDER: the areas Huurbaken buys in, as German postal code prefixes (10–14 = Berlin).
export const buyingAreaPrefixes = ["10", "11", "12", "13", "14"];
// PLACEHOLDER: from this many units, a building or portfolio goes to the portfolio team.
export const portfolioTeamMinUnits = 10;

export const postalCodePattern = /^\d{5}$/; // German postal code
export const needsUnitCount = (type?: PropertyType) => type === "BUILDING" || type === "PORTFOLIO";

export const eligibilitySchema = z.object({
  type: z.enum(propertyTypes),
  postalCode: z.string().trim().regex(postalCodePattern),
  rentalStatus: z.enum(rentalStatuses),
  units: z.number().int().min(1).max(10_000),
});
export type EligibilityAnswers = z.infer<typeof eligibilitySchema>;

export type EligibilityResult =
  | { result: "SUITABLE"; reason: "fits" | "portfolioTeam" }
  | { result: "UNSURE"; reason: "vacant" | "unknownRental" }
  | { result: "UNLIKELY"; reason: "outsideArea" };

export function checkEligibility(a: EligibilityAnswers): EligibilityResult {
  if (!buyingAreaPrefixes.some((p) => a.postalCode.startsWith(p))) return { result: "UNLIKELY", reason: "outsideArea" };
  if (a.rentalStatus === "VACANT") return { result: "UNSURE", reason: "vacant" };
  if (a.rentalStatus === "UNKNOWN") return { result: "UNSURE", reason: "unknownRental" };
  if (needsUnitCount(a.type) && a.units >= portfolioTeamMinUnits) return { result: "SUITABLE", reason: "portfolioTeam" };
  return { result: "SUITABLE", reason: "fits" };
}

/** sessionStorage key: the answers prefill steps 1–2 of the submission form after login. */
export const eligibilityStorageKey = "huurbaken.eligibility";

/** `?type=` presets used by the "What We Buy" cards. */
export const typePresets: Record<string, readonly PropertyType[]> = {
  house: ["HOUSE"],
  apartment: ["APARTMENT"],
  "building-or-portfolio": ["BUILDING", "PORTFOLIO"],
};
