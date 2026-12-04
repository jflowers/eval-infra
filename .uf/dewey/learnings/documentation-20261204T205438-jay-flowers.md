---
tag: documentation
author: jay-flowers
category: pattern
created_at: 2026-12-04T20:54:38Z
identity: documentation-20261204T205438-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

When a README links a specs/ directory as its design reference, audit the linked artifacts for currency before merging. eval-infra's README linked specs/001-eval-infra-tooling, whose quickstart.md still installed opencode-ai@1.2.26 (a version the repo's own CI notes times out every fixture), cloned the pre-fork jflowers/eval-infra slug, and showed a caller shape the current reusable workflow had replaced. Accurate documentation that routes readers into stale artifacts misleads as effectively as inaccurate documentation.
