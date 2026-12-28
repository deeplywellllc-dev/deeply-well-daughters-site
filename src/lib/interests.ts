export const INTERESTS = [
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

export type InterestId = (typeof INTERESTS)[number]["id"];

export const INTEREST_IDS = INTERESTS.map((item) => item.id);

export function interestLabel(id: string): string {
  return INTERESTS.find((item) => item.id === id)?.label ?? id;
}

export function isInterestId(value: string): value is InterestId {
  return (INTEREST_IDS as readonly string[]).includes(value);
}
