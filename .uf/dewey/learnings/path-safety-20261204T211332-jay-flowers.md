---
tag: path-safety
author: jay-flowers
category: pattern
created_at: 2026-12-04T21:13:32Z
identity: path-safety-20261204T211332-jay-flowers
tier: draft
as_of: "eval-infra@01782217a8970da1559c17685d12deef944e13f5"
---

When a data file carries a path to another file (run.json → trajectory/answer_key, answer-key.yaml → present.file), a schema description like "workdir-relative path" is documentation, not enforcement. node:path.join silently accepts absolute paths (join(dir, "/etc/x") === "/etc/x") and ../ escapes, so the resolution site needs a containment check: resolve() the joined path and verify it stays under the documented root, or reject absolute paths and .. segments at load time. Eval drivers that merge run trees from CI shards or shared experiments treat those trees as external input, so their embedded file references deserve the same validation as user input.
