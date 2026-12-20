export type Protocol = "vless" | "vmess" | "trojan" | "shadowsocks";

export interface NodeCandidate {
  id: string;
  name: string;
  status: string;
  protocol_capabilities: string;
}

export interface RequestedTransport {
  protocol: Protocol;
  transport?: string;
  security?: string;
}

type ProtocolCapability = {
  enabled: boolean;
  transports?: string[];
  security?: string[];
};

type CapabilityDocument = {
  protocols?: Partial<Record<Protocol, ProtocolCapability>>;
};

/**
 * Select only a node that explicitly advertises the requested capability.
 * Malformed or unknown capability documents are rejected, never guessed.
 * This selector does not authenticate a node or provision a client.
 */
export function selectCompatibleNode(
  candidates: NodeCandidate[],
  requested: RequestedTransport,
): NodeCandidate | null {
  const compatible = candidates.filter((node) => {
    if (node.status !== "online") return false;

    let document: CapabilityDocument;
    try {
      document = JSON.parse(node.protocol_capabilities) as CapabilityDocument;
    } catch {
      return false;
    }

    const capability = document?.protocols?.[requested.protocol];
    if (!capability || capability.enabled !== true) return false;

    if (
      requested.transport &&
      (!Array.isArray(capability.transports) ||
        !capability.transports.includes(requested.transport))
    ) return false;

    if (
      requested.security &&
      (!Array.isArray(capability.security) ||
        !capability.security.includes(requested.security))
    ) return false;

    return true;
  });

  return compatible.sort((a, b) => a.name.localeCompare(b.name))[0] ?? null;
}