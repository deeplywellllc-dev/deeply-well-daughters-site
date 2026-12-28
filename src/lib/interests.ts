export const SAY_GRACE_INTEREST = {
  id: "saygrace",
  label: "Say Grace — Dinner by Invitation",
} as const;

export const LEGACY_INTERESTS = [
  {
    id: "garden",
    label: "Abigail's Garden — The Summer Salon — Invitation List",
  },
  {
    id: "book",
    label: "Gathering Graces Table Book — Founding Edition Pre-Order",
  },
  {
    id: "merch",
    label: "Say Grace Heirloom Gifts — Early Access",
  },
] as const;

export const INTERESTS = [SAY_GRACE_INTEREST, ...LEGACY_INTERESTS] as const;

export type InterestId = (typeof INTERESTS)[number]["id"];

export const INTEREST_IDS = INTERESTS.map((item) => item.id);

export const DEFAULT_WAITLIST_INTERESTS: InterestId[] = [SAY_GRACE_INTEREST.id];

export function interestLabel(id: string): string {
  return INTERESTS.find((item) => item.id === id)?.label ?? id;
}

export function isInterestId(value: string): value is InterestId {
  return (INTEREST_IDS as readonly string[]).includes(value);
}
