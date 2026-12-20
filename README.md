# Subscription Core: Public Modules

This repository contains the public, reusable tooling layer for a subscription platform: CI validation, VPN node capability selection, and provider-policy eligibility primitives.

## Scope

- Public CI workflow for the modules in this repository.
- A fail-closed selector for VPN nodes that explicitly advertise protocol, transport, and security capabilities.
- Provider eligibility rules that reject hosting candidates unless their current published terms explicitly permit the intended VPN/proxy use and, where relevant, commercial resale.
- Tests and documentation for these public modules.

## Deliberate boundary

This repository does **not** contain customer records, admin authentication, subscription entitlements, payment processing, bot credentials, Cloudflare account identifiers, database identifiers, node private keys, or production configuration. Those belong in a separately secured private service and secret stores.

This repository does not provide a VPN server, install Xray, discover live providers from the internet, issue V2RayNG configurations, or claim that a VPN node is online. A capability declaration is only a contract; a real node must be independently authenticated and integration-tested before use.

## Development

Requirements: Node.js 22 or newer.

```sh
npm install
npm run typecheck
npm test
```

## Status

The modules here are source-level building blocks. Production readiness requires a real, policy-compliant data-plane host, an authenticated node agent, usage accounting, revocation, and external integration tests.
