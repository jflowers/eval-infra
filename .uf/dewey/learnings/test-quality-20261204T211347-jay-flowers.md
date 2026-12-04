---
tag: test-quality
author: jay-flowers
category: pattern
created_at: 2026-12-04T21:13:47Z
identity: test-quality-20261204T211347-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

Dual-fidelity golden test for ported scoring logic (eval-infra PR #11, driver/__tests__/golden.test.ts): when porting a scorer/matcher, keep two checks against one trimmed real-data fixture set. First, score the complete data with the corrected keys and pin the new numbers. Second, reconstruct the legacy consumer's view of the data (the truncated summary it actually read, plus its original patterns) and assert the port reproduces the legacy report cell-for-cell. The first check pins current behavior; the second proves the port is faithful rather than merely self-consistent — a plain golden test cannot distinguish a correct port from one that drifted the same way in both directions.
