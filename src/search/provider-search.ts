import {
  isProviderEligible,
  type ProviderEvidence,
  type ProviderRequirements,
} from "./provider-eligibility.ts";

export interface ProviderSearchBackend {
  search(query: string): Promise<ProviderEvidence[]>;
}

/**
 * Search adapter for an injected provider catalogue/search backend.
 * This module does not make network requests or certify the truth of provider claims.
 * The backend must attach current, source-linked evidence to every candidate.
 */
export async function searchEligibleProviders(
  backend: ProviderSearchBackend,
  query: string,
  requirements: ProviderRequirements,
  limit = 20,
): Promise<ProviderEvidence[]> {
  const normalizedQuery = query.trim();
  if (!normalizedQuery) throw new Error("search_query_required");
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) {
    throw new Error("invalid_search_limit");
  }

  const candidates = await backend.search(normalizedQuery);
  return candidates
    .filter((candidate) => isProviderEligible(candidate, requirements))
    .slice(0, limit);
}
