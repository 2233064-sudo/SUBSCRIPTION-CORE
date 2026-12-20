# Subscription Core: Public Modules

This repository contains the public, reusable tooling layer for a subscription platform: CI validation, VPN node capability selection, and provider-search eligibility primitives.

## Scope

- Public GitHub Actions CI for the modules in this repository.
- A fail-closed selector for VPN nodes that explicitly advertise protocol, transport, and security capabilities.
- A provider-search adapter that accepts an injected catalogue/search backend and filters results using source-linked evidence.
- Provider eligibility rules that reject hosting candidates unless current published terms explicitly permit VPN/proxy use and, for commercial services, resale.
- Automated tests and documentation for these public modules.

## Deliberate boundary

This repository does **not** contain customer records, admin authentication, subscription entitlements, payment processing, bot credentials, Cloudflare account identifiers, database identifiers, node private keys, or production configuration. Those belong in a separately secured private service and secret stores.

This repository does not provide a VPN server, install Xray, perform its own live internet search, certify provider claims, issue V2RayNG configurations, or claim that a VPN node is online. The search adapter requires an external backend to supply current, source-linked evidence. A capability declaration is only a contract; a real node must be independently authenticated and integration-tested before use.

## Development

Requirements: Node.js 22 or newer.

```sh
npm install
npm run typecheck
npm test
```

## Verified status

The current public CI run completed successfully: TypeScript typecheck passed and all 12 unit tests passed. This validates only the public modules, not the private Worker application or a live VPN service.

Production readiness still requires a real, policy-compliant data-plane host, an authenticated node agent, usage accounting, revocation, and external integration tests.
