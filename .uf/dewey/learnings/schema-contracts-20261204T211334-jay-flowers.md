---
tag: schema-contracts
author: jay-flowers
category: pattern
created_at: 2026-12-04T21:13:34Z
identity: schema-contracts-20261204T211334-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

When a PR ships a JSON Schema as the documented contract for a shape that hand-rolled TypeScript also validates or produces, add a structural conformance test in the same PR — validate a produced object (or loaded fixture) against the schema's declared fields and required keys. eval-infra PR 11 did this for score-report.schema.json (score.test.ts schemaFieldProblems: every produced key must be declared, every required key present) but not for answer-key.schema.json, whose hand-rolled validator in answer-key.ts "mirrors it without a JSON Schema dependency". Nothing loads the answer-key schema, so drift between the two artifacts would be silent while the schema stays cited as authoritative in AGENTS.md. The guard pattern already existed inside the same PR — the failure was not applying it to every schema the PR ships.
