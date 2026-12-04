---
tag: documentation
author: jay-flowers
category: context
created_at: 2026-12-04T21:13:38Z
identity: documentation-20261204T211338-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

In unbound-force/eval-infra, AGENTS.md is the only prose documentation surface: the repo has no README.md or CHANGELOG.md, and CLAUDE.md and .cursorrules import or reference AGENTS.md instead of duplicating it, so AGENTS.md edits propagate without mirror updates. New driver CLI surface is documented by appending sections after the <!-- SPECKIT END --> marker. When verifying documentation claims for this repo, check driver/package.json scripts and the argument-parsing switches in the entry scripts (run-eval.ts parseArgs, score.ts parseScoreArgs, check-key.ts main) — they are the authoritative CLI contract — and treat driver/schemas/answer-key.schema.json plus the golden keys under driver/__tests__/golden/keys*/ as the answer-key format reference.
