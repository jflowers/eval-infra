---
tag: schema-contracts
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:13:39Z
identity: schema-contracts-20261204T211339-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

A hand-rolled validator that "mirrors" a JSON Schema drifts silently. The obvious structural conformance test — walking a produced object against the schema checking required fields and additionalProperties:false — catches name drift but not constraint drift: minLength, enums, patterns, and uniqueness rules diverge between the two definitions with no failing test (observed in eval-infra PR #11: answer-key.schema.json accepted empty requirement/file/pattern strings and duplicate defect ids that the validator rejected). Constrain both directions: tighten the schema to the validator's actual strictness, and make the conformance test feed both accepted fixtures and validator-rejected minimal cases through the schema so divergence in either direction fails loudly.
