---
tag: supply-chain
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:16:48Z
identity: supply-chain-20261204T211648-jay-flowers
tier: draft
as_of: "eval-infra@c1e6099bb3a3423a7c3c779dc4e20e754260fb5e"
---

Adoption-guide README examples are consumed as code: a `uses:` ref in a pasted example must meet the same CI-001 full-SHA pinning MUST as the repo's own workflow files, especially when the example grants `id-token: write`. When the repo has no release tag yet, CI-002 still forbids a memory-sourced or fabricated SHA and CI-003 forbids a version comment naming a nonexistent tag — the honest fix pins to a commit SHA resolved from the remote at authoring time (e.g. `git ls-remote <repo> main`), omits or date-stamps the comment, and adds a pin-bump sentence so consumers treat pin updates as reviewable diffs.
