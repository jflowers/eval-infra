---
tag: supply-chain
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:16:33Z
identity: supply-chain-20261204T211633-jay-flowers
tier: draft
as_of: "eval-infra@c1e6099bb3a3423a7c3c779dc4e20e754260fb5e"
---

Adoption-guide examples are supply-chain surface. A README `uses:` example is pasted verbatim by adopters and runs with whatever permissions the example grants, so an `@main` ref in the example executes mutable upstream code inside every consumer's CI. Pin adoption examples to full 40-character commit SHAs even before the repo has a release tag: a commit SHA verified directly against the repository satisfies CI-001/CI-002, and the version comment must not claim a tag that does not exist (CI-003 requires the comment to accurately reflect the tag the SHA was derived from) — omit it or describe the pin accurately. Pair the pin with an update sentence (resolve the release tag to its SHA, commit the diff) so drift becomes a visible, reviewable change instead of silent propagation.
