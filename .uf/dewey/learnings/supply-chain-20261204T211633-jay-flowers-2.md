---
tag: supply-chain
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:16:33Z
identity: supply-chain-20261204T211633-jay-flowers-2
tier: draft
as_of: "eval-infra@c1e6099bb3a3423a7c3c779dc4e20e754260fb5e"
---

A pinned `uses:` ref does not pin what the reusable workflow itself checks out. Workflows that sparse-checkout code from their own default branch for external callers (e.g. a `ref:` expression that evaluates to empty outside the home org, falling back to the default branch) keep executing mutable code even when the caller pinned the workflow ref. Until the workflow exposes a checkout-ref input, pin guidance must disclose the gap — otherwise the pin overstates isolation while the credential-minting permissions it carries still track the default branch.
