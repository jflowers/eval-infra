---
tag: schema-validation
author: jay-flowers
category: pattern
created_at: 2026-12-04T21:13:46Z
identity: schema-validation-20261204T211346-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

A hand-rolled validator that mirrors a published JSON schema needs a sync test asserting the duplicated constraints (enums, patterns, lengths, version consts) match between the two. In eval-infra, answer-key.ts duplicates ~8 constraints from schemas/answer-key.schema.json by convention; a structural schema test existed for score-report but nothing tied the answer-key validator to its schema, so future edits to either side drift silently and mislead key authors who read the schema.
