export const AGE_RANGES = [
  "18–24",
  "25–34",
  "35–44",
  "45–54",
  "55–64",
  "65 and older",
] as const;

export type AgeRange = (typeof AGE_RANGES)[number];

export const CONVERSATION_CHOICES = [
  "Feeling fabulous at every age",
  "Love and partnership",
  "Good food and the trip I'll never forget",
  "Bosses, careers and big leaps",
  "Motherhood, the mess and the magic",
  "Knowing your worth (and adding tax)",
  "Friends who feel like family",
  "Starting over, and loving it",
  "Faith that carries you through",
  "Something else on my heart (tell us)",
] as const;

export type ConversationChoice = (typeof CONVERSATION_CHOICES)[number];

export const CONVERSATION_OTHER = CONVERSATION_CHOICES[CONVERSATION_CHOICES.length - 1];

export function isAgeRange(value: string): value is AgeRange {
  return (AGE_RANGES as readonly string[]).includes(value);
}

export function isConversationChoice(value: string): value is ConversationChoice {
  return (CONVERSATION_CHOICES as readonly string[]).includes(value);
}
