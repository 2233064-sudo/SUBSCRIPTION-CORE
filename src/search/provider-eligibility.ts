export interface ProviderEvidence {
  providerId: string;
  evidenceUrl: string;
  checkedAt: string;
  isFree: boolean;
  noPaymentCard: boolean;
  permanent: boolean;
  permitsVpn: boolean;
  permitsProxyOrTunnel: boolean;
  permitsCommercialResale: boolean;
}

export interface ProviderRequirements {
  requireFree: boolean;
  requireNoPaymentCard: boolean;
  requirePermanent: boolean;
  commercialService: boolean;
}

/**
 * Eligibility gate for provider-search results.
 * Missing, stale, malformed, or negative evidence must be rejected upstream.
 * This function evaluates supplied evidence only; it does not perform web search.
 */
export function isProviderEligible(
  evidence: ProviderEvidence,
  requirements: ProviderRequirements,
): boolean {
  if (!evidence.providerId.trim() || !evidence.evidenceUrl.trim()) return false;
  if (!Number.isFinite(Date.parse(evidence.checkedAt))) return false;
  if (requirements.requireFree && evidence.isFree !== true) return false;
  if (requirements.requireNoPaymentCard && evidence.noPaymentCard !== true) return false;
  if (requirements.requirePermanent && evidence.permanent !== true) return false;
  if (evidence.permitsVpn !== true || evidence.permitsProxyOrTunnel !== true) return false;
  if (requirements.commercialService && evidence.permitsCommercialResale !== true) return false;
  return true;
}