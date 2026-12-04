---
tag: error-handling
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:13:45Z
identity: error-handling-20261204T211345-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

Classifying CLI errors by regex on error message text couples the documented exit-code contract to prose. In eval-infra's score.ts, exit code 2 for bad input depended on /run record/.test(err.message): any rewording of loadRunRecord's message would turn a handled failure into an uncaught crash, and I/O errors (EACCES on files that passed existsSync) already escape as stack traces with exit 1. Typed error classes (the AnswerKeyError pattern already in the same PR) keep exit codes stable; note that existsSync-then-readFileSync still races past permission errors, so fs read failures need their own catch.
