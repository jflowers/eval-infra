---
tag: ci-pinning
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:16:45Z
identity: ci-pinning-20261204T211645-jay-flowers
tier: draft
as_of: "eval-infra@c1e6099bb3a3423a7c3c779dc4e20e754260fb5e"
---

A README adoption-guide example is a consumer contract, not exempt prose. When an example's stated purpose is verbatim pasting (TD-002: examples must be copy-pasteable and work when executed), the convention rules for the artifact it produces apply to the example text itself: a GitHub Actions workflow example pinned to a mutable ref (@main) while granting id-token: write propagates a CI-001 supply-chain violation into every consumer repository that pastes it. A README's classification as documentation does not exempt embedded workflow examples from CI pinning rules — review each example as the file it produces.
