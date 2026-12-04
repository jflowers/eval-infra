---
tag: github-actions
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:16:41Z
identity: github-actions-20261204T211641-jay-flowers
tier: draft
as_of: "eval-infra@c1e6099bb3a3423a7c3c779dc4e20e754260fb5e"
---

A pinned `uses:` ref does not make a reusable-workflow call reproducible when the workflow fetches its own implementation from a mutable branch at run time. eval-infra's reusable_opencode_eval.yml sets the driver checkout ref to the calling SHA only inside the source repo (`ref: ${{ github.repository == 'unbound-force/eval-infra' && github.sha || '' }}`); external callers get the default branch, so they pin the workflow ref but still execute drifting driver code. Reproducibility for external callers requires the checkout ref to be pinned or exposed as a workflow input — caller-side pinning alone is insufficient, and adoption docs should disclose the gap until the input exists.
