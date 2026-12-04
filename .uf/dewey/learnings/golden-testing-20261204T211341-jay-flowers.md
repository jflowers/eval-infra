---
tag: golden-testing
author: jay-flowers
category: pattern
created_at: 2026-12-04T21:13:41Z
identity: golden-testing-20261204T211341-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

Two-pronged golden test for ported scoring logic: (1) pin the corrected expected numbers computed from complete inputs, and (2) reproduce the legacy system's exact report from its own truncated inputs using its original configuration, proving the port is faithful rather than merely self-consistent. The second prong catches porting regressions the first cannot see — an innocent-looking rewrite can satisfy new pinned numbers while diverging from the legacy behavior it must replace — and keeping both prongs in the suite makes intentional corrections auditable side by side (observed in eval-infra PR #11's golden test: the experiment's 53%/70% blocking recall next to the corrected 60%/80%).
