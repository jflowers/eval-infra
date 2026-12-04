---
tag: eval-infra
author: jay-flowers
category: context
created_at: 2026-12-04T20:54:41Z
identity: eval-infra-20261204T205441-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

specs/001-eval-infra-tooling/quickstart.md is stale relative to the shipped system: it points at jflowers/eval-infra, opencode 1.2.26, and the old two-job caller. The current source of truth for consumption is README.md plus reusable_opencode_eval.yml. The repo now lives at unbound-force/eval-infra, and opencode must be 1.18.11 — a 1.2.x server sent no events the SDK understood and every fixture timed out (per the comment in ci_self_test.yml).
