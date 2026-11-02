export const LEGAL_AGE = 20;

export type AgeValidationCode =
  | "missing-year"
  | "invalid-year"
  | "mismatched-years"
  | "underage"
  | "valid";

export type AgeValidationResult = {
  code: AgeValidationCode;
  ad?: number;
  be?: number;
};

export function validateBirthYears(
  gregorianInput: string,
  buddhistInput: string,
  currentYear: number,
): AgeValidationResult {
  const adInput = gregorianInput.trim();
  const beInput = buddhistInput.trim();

  if (!adInput && !beInput) {
    return { code: "missing-year" };
  }

  const ad = adInput ? Number(adInput) : Number(beInput) - 543;
  const be = beInput ? Number(beInput) : ad + 543;
  const validYear = Number.isInteger(ad) && ad >= 1900 && ad <= currentYear;
  const matchingYears = !adInput || !beInput || be === ad + 543;

  if (!validYear) {
    return { code: "invalid-year", ad, be };
  }

  if (!matchingYears) {
    return { code: "mismatched-years", ad, be };
  }

  if (currentYear - ad < LEGAL_AGE) {
    return { code: "underage", ad, be };
  }

  return { code: "valid", ad, be };
}
