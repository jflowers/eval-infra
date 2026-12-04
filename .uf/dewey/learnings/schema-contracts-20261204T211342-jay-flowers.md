---
tag: schema-contracts
author: jay-flowers
category: pattern
created_at: 2026-12-04T21:13:42Z
identity: schema-contracts-20261204T211342-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

When a JSON Schema is published as the contract for generated output (eval-infra's scores.json), pre-declaring optional fields for deferred follow-up stories creates dead contract surface: no code emits the fields, and structural conformance tests that walk produced keys against the schema cannot detect the gap (they only catch undeclared keys, not unproduced ones). Keep the published schema matched to what the current code emits and add new fields in the same change that starts producing them; if forward-declaration is deliberate, mark it in the field description (e.g. "reserved for US2") so consumers do not read it as current capability.
