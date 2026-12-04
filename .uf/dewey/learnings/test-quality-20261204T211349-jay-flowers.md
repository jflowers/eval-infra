---
tag: test-quality
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:13:49Z
identity: test-quality-20261204T211349-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

A hand-rolled schema-conformance checker that walks required keys and rejects unknown ones validates field NAMES, not values — it is blind to enum, pattern, and minimum violations the production code can emit. Two follow-on gaps appear together in eval-infra PR #11: (1) matchFindings stored uppercased-but-unvalidated severity strings into hits, which score-report.schema.json constrains to a four-value enum, so a reachable input (missing/unknown severity) produces an invalid scores.json that no test catches; (2) validateAnswerKey hand-mirrors answer-key.schema.json with no drift test comparing the TS constants to the schema's enums/patterns. When a committed JSON Schema is the contract, either run a real validator in tests or add explicit value assertions for enum-constrained fields, and pair any hand-mirrored validator with a drift test that loads the schema and compares it to the code constants.
