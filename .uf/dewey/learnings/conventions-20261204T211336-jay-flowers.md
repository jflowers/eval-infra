---
tag: conventions
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:13:36Z
identity: conventions-20261204T211336-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

Synthetic marker strings exchanged between a producer and its consumers form a silent cross-module contract. In eval-infra, run-eval.ts unshifts synthetic assertion rows labeled "run completed" and "trajectory"; the new scoring.ts exempts exactly those labels from validity-assertion exclusion (so timed-out runs keep round-one scores per FR-015) and runs.ts derives legacy exit_status from the "run completed" label — the same literal now lives in three modules. A producer-side rename would silently flip affected runs to excluded:validity-assertions with no compile error and no producer-side test failure. Once a marker literal reaches its third occurrence it has crossed the CS-004 extraction threshold: extract a shared exported constant at the duplication site, not after.
