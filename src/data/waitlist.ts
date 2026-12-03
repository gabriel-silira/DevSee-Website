export const registration = { available: false, state: "unavailable" } as const;
export const formStates = [
  "unavailable",
  "initial",
  "valid",
  "invalidEmail",
  "missingConsent",
  "loading",
  "pending",
  "success",
  "duplicate",
  "network",
  "unexpected",
  "cancelled",
] as const;
export type FormState = (typeof formStates)[number];
export const interests = [
  "web",
  "mobile",
  "electronics",
  "robotics",
  "games",
  "ai",
  "openSource",
  "other",
] as const;

// Use HTML email validity, without a second domain or address policy.
export function validateRegistration(
  email: Pick<ValidityState, "valueMissing" | "typeMismatch">,
  consent: boolean,
) {
  if (email.valueMissing || email.typeMismatch) return "invalidEmail";
  return consent ? "valid" : "missingConsent";
}

export function statusMessage(state: FormState) {
  return state === "duplicate" ? "pending" : state;
}
