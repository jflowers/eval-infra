---
tag: documentation
author: jay-flowers
category: gotcha
created_at: 2026-12-04T20:54:36Z
identity: documentation-20261204T205436-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

In eval-infra, README CLI documentation must be verified against driver/run-eval.ts parseArgs defaults and the consuming call sites, not against specs/001-eval-infra-tooling/quickstart.md. The quickstart predates the current driver and its wording gets inherited: it documents `--timeout <seconds>` as "Override per-fixture timeout", which was copied into README.md, but run-eval.ts:404 computes `(task.timeout_seconds ?? args.timeout)`, so a fixture's own timeout_seconds always wins and --timeout is only the fallback default (900). Docs sourced from stale spec artifacts propagate the stale artifact's errors.
