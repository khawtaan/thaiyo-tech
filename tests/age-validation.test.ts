import assert from "node:assert/strict";
import test from "node:test";
import { validateBirthYears } from "../src/lib/age-validation.ts";

test("accepts a valid Gregorian year", () => {
  assert.equal(validateBirthYears("2000", "", 2026).code, "valid");
});

test("accepts a valid Buddhist year", () => {
  const result = validateBirthYears("", "2543", 2026);
  assert.equal(result.code, "valid");
  assert.equal(result.ad, 2000);
});

test("accepts matching Gregorian and Buddhist years", () => {
  assert.equal(validateBirthYears("2000", "2543", 2026).code, "valid");
});

test("rejects mismatched year formats", () => {
  assert.equal(validateBirthYears("2000", "2544", 2026).code, "mismatched-years");
});

test("rejects a future birth year", () => {
  assert.equal(validateBirthYears("2027", "", 2026).code, "invalid-year");
});

test("rejects visitors younger than the legal age", () => {
  assert.equal(validateBirthYears("2007", "", 2026).code, "underage");
});

test("rejects an empty submission", () => {
  assert.equal(validateBirthYears("", "", 2026).code, "missing-year");
});
