import test from "node:test";
import assert from "node:assert/strict";
import { searchEligibleProviders } from "../src/search/provider-search.ts";

const evidence = (providerId, overrides = {}) => ({
  providerId,
  evidenceUrl: "https://example.com/terms",
  checkedAt: "2026-12-21T00:00:00.000Z",
  isFree: true,
  noPaymentCard: true,
  permanent: true,
  permitsVpn: true,
  permitsProxyOrTunnel: true,
  permitsCommercialResale: true,
  ...overrides,
});
const requirements = {
  requireFree: true,
  requireNoPaymentCard: true,
  requirePermanent: true,
  commercialService: true,
};

test("searches backend and returns only policy-eligible provider evidence", async () => {
  const backend = {
    search: async (query) => {
      assert.equal(query, "permanent no-card VPN hosting");
      return [
        evidence("eligible"),
        evidence("forbidden", { permitsVpn: false }),
        evidence("resale-unclear", { permitsCommercialResale: false }),
      ];
    },
  };
  const results = await searchEligibleProviders(
    backend,
    " permanent no-card VPN hosting ",
    requirements,
  );
  assert.deepEqual(results.map((item) => item.providerId), ["eligible"]);
});

test("rejects empty query and invalid result limits", async () => {
  const backend = { search: async () => [] };
  await assert.rejects(() => searchEligibleProviders(backend, "  ", requirements), /search_query_required/);
  await assert.rejects(() => searchEligibleProviders(backend, "vpn", requirements, 0), /invalid_search_limit/);
});

test("bounds the number of returned eligible providers", async () => {
  const backend = { search: async () => [evidence("one"), evidence("two"), evidence("three")] };
  const results = await searchEligibleProviders(backend, "vpn", requirements, 2);
  assert.equal(results.length, 2);
});