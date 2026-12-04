---
tag: cli-flag-interactions
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:13:43Z
identity: cli-flag-interactions-20261204T211343-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

Adding a multiplier flag to a CLI (eval-infra run-eval.ts --reps N) silently invalidates other consumers of the same parsed-args object that assume one execution per unit: the pre-existing dry-run cost estimator kept reporting single-run cost, under-forecasting N×. When adding a flag that changes how many times work runs, grep the command's other paths (estimation, reporting, summary writing) for reads of the same args and update them or explicitly annotate the composition.
