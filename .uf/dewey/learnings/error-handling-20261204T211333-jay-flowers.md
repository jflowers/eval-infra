---
tag: error-handling
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:13:33Z
identity: error-handling-20261204T211333-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

In batch file-processing CLIs, a bare SyntaxError from JSON.parse loses the file identity: "Unexpected end of JSON input" over a merged tree of hundreds of run.json files is unlocatable, and catching it at the CLI top level preserves no path. Wrap each per-file parse in try/catch that prefixes the file path before rethrowing — the answer-key loader's "unreadable: <message>" wrapper is the in-repo pattern to copy — so one corrupt file in a merged tree stays diagnosable.
