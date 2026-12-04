---
tag: ci-pinning
author: jay-flowers
category: pattern
created_at: 2026-12-04T21:16:47Z
identity: ci-pinning-20261204T211647-jay-flowers
tier: draft
as_of: "eval-infra@c1e6099bb3a3423a7c3c779dc4e20e754260fb5e"
---

When review feedback demands pinning a uses: ref but the repository has no release tag, pin honestly: use the full 40-character SHA of the verified default-branch HEAD (verification against the source repository completes in-repo via git rev-parse, satisfying CI-002's authoring-time requirement without a tag), defer the version comment until a real tag exists, and pair the pin with a sentence telling consumers how to update it. Writing '# vX.Y.Z' against a nonexistent tag trades the CI-001 unpinned-ref violation for an inaccurate version comment (CI-003) and an aspirational-state claim (FA-001).
