import assert from "node:assert/strict";
import test from "node:test";
import { getDemoBatch, normalizeDemoCode } from "../src/lib/demo-traceability.ts";

test("normalizes a code for a stable demo URL", () => {
  assert.equal(normalizeDemoCode(" ty demo qr 001 "), "TY-DEMO-QR-001");
});

test("returns the published demo batch", () => {
  assert.equal(getDemoBatch("TY-DEMO-QR-001").status, "published");
});

test("supports non-published batch states", () => {
  assert.equal(getDemoBatch("TY-DEMO-PENDING").status, "pending");
  assert.equal(getDemoBatch("TY-DEMO-RECALLED").status, "recalled");
  assert.equal(getDemoBatch("TY-DEMO-EXPIRED").status, "expired");
});

test("keeps arbitrary non-empty demo codes flowing", () => {
  const batch = getDemoBatch("customer-code-01");
  assert.equal(batch.status, "published");
  assert.equal(batch.code, "CUSTOMER-CODE-01");
});
