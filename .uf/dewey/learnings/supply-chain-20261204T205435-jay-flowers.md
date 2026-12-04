---
tag: supply-chain
author: jay-flowers
category: gotcha
created_at: 2026-12-04T20:54:35Z
identity: supply-chain-20261204T205435-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

A README quick-start that shows consumers how to call a reusable workflow is supply-chain surface, not just prose: the example's `uses:` reference gets copy-pasted verbatim into consumer repositories (the content pack's TD-002 even requires examples be copy-pasteable), so an unpinned `@main` in documentation exports a mutable-ref consumption pattern — amplified when the example grants `id-token: write`. Pin documented `uses:` examples to full 40-character commit SHAs with version comments (CI-001/CI-002/CI-003), consistent with how the repo pins external workflows in its own CI (eval-infra's ci_self_test.yml pins jflowers/ship's pr-scope.yml by SHA while its README prescribed @main). Second-order gotcha: a pinned `uses:` ref does not pin code the workflow itself checks out — eval-infra's reusable workflow sparse-checkouts the driver from `main` for external callers, so full run reproducibility needs a ref input too.
