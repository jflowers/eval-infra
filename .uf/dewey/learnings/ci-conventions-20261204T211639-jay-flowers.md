---
tag: ci-conventions
author: jay-flowers
category: gotcha
created_at: 2026-12-04T21:16:39Z
identity: ci-conventions-20261204T211639-jay-flowers
tier: draft
as_of: "eval-infra@c1e6099bb3a3423a7c3c779dc4e20e754260fb5e"
---

Documentation examples that consumers paste verbatim inherit the CI convention pack's action-pinning rules (CI-001): a README adoption guide showing `uses: org/repo/.github/workflows/x.yml@main` propagates an unpinned, permission-bearing workflow ref into every consumer repository that follows the guide. Pin workflow examples in docs to full 40-character commit SHAs exactly as committed workflow files are pinned, and add a sentence telling consumers how to update the pin. When the source repo has no release tag yet, pin to an in-repo verifiable commit SHA (e.g., the commit the docs ship with, resolved via git rev-parse) with a non-version comment such as `# pinned — update to pick up changes` — CI-003 requires a version comment to reflect the tag actually used to derive the SHA, so fabricating a version label trades one violation for another.
