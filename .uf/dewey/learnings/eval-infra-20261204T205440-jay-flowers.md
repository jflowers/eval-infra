---
tag: eval-infra
author: jay-flowers
category: pattern
created_at: 2026-12-04T20:54:40Z
identity: eval-infra-20261204T205440-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

eval-infra's README.md (added in PR #9) is a byte-accurate mirror of the driver and workflow contracts: the workflow input table mirrors reusable_opencode_eval.yml inputs/defaults (model google-vertex-anthropic/claude-opus-4-6@default, opencode-version 1.18.11, timeout-minutes 60, profile baseline), the options table mirrors run-eval.ts parseArgs defaults (--epsilon 0.10, --tolerance 0.05, --output eval-out, --fixtures .eval/fixtures), and the task.yaml/rubric.md examples mirror .eval/fixtures/driver-smoke. Future changes to workflow inputs, CLI flags, or fixture schemas must update README.md in the same change or the public docs drift from the contract the driver enforces.
