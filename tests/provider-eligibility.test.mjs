import test from "node:test";
import assert from "node:assert/strict";
import { isProviderEligible } from "../src/search/provider-eligibility.ts";

const validEvidence = {
  providerId: "provider-example",
  evidenceUrl: "https://example.com/terms",
  checkedAt: "2026-12-21T00:00:00.000Z",
  isFree: true,
  noPaymentCard: true,
  permanent: true,
  permitsVpn: true,
  permitsProxyOrTunnel: true,
  permitsCommercialResale: true,
};
const requirements = {
  requireFree: true,
  requireNoPaymentCard: true,
  requirePermanent: true,
  commercialService: true,
};

test("accepts only complete evidence that meets all requirements", () => {
  assert.equal(isProviderEligible(validEvidence, requirements), true);
});

test("rejects providers whose terms prohibit VPN or tunneling", () => {
  assert.equal(isProviderEligible({ ...validEvidence, permitsVpn: false }, requirements), false);
  assert.equal(isProviderEligible({ ...validEvidence, permitsProxyOrTunnel: false }, requirements), false);
});

test("rejects free-hosting claims that require a card or expire", () => {
  assert.equal(isProviderEligible({ ...validEvidence, noPaymentCard: false }, requirements), false);
  assert.equal(isProviderEligible({ ...validEvidence, permanent: false }, requirements), false);
});

test("rejects commercial resale without explicit permission", () => {
  assert.equal(isProviderEligible({ ...validEvidence, permitsCommercialResale: false }, requirements), false);
});

test("rejects missing or invalid evidence metadata", () => {
  assert.equal(isProviderEligible({ ...validEvidence, evidenceUrl: "" }, requirements), false);
  assert.equal(isProviderEligible({ ...validEvidence, checkedAt: "not-a-date" }, requirements), false);
});