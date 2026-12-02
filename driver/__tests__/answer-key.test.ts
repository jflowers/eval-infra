import { describe, expect, test } from "bun:test"
import { mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

import { AnswerKeyError, loadAnswerKey, readAnswerKey, validateAnswerKey } from "../answer-key.ts"

function defect(over: Record<string, unknown> = {}) {
  return {
    id: "S1",
    summary: "a planted defect",
    requirement: "RR-FR-001",
    class: "missing-implementation",
    expected_severity: "HIGH",
    origin: "invented",
    file: "lookup\\.go$",
    all: ["environ", "cmd\\.Env"],
    present: { file: "lookup.go", pattern: "^(?![\\s\\S]*cmd\\.Env)" },
    ...over,
  }
}

function key(over: Record<string, unknown> = {}) {
  return { version: "1.0.0", scenario: "recall-seeded", kind: "seeded", defects: [defect()], ...over }
}

function problems(raw: unknown): string[] {
  try {
    validateAnswerKey(raw)
  } catch (err) {
    if (err instanceof AnswerKeyError) return err.problems
    throw err
  }
  return []
}

describe("validateAnswerKey", () => {
  test("accepts a seeded key and compiles patterns case-insensitively", () => {
    const k = validateAnswerKey(key())
    expect(k.kind).toBe("seeded")
    expect(k.defects[0].file.test("internal/refs/LOOKUP.GO")).toBe(true)
    expect(k.defects[0].all.map((r) => r.flags)).toEqual(["i", "i"])
    expect(k.defects[0].present.pattern.test("x := 1")).toBe(true)
  })

  test("accepts a clean key with no defects", () => {
    expect(validateAnswerKey(key({ kind: "clean", defects: [] })).defects).toEqual([])
  })

  test("a seeded key needs a defect; a clean key has none", () => {
    expect(problems(key({ defects: [] }))).toContain("defects: a seeded key needs at least one defect")
    expect(problems(key({ kind: "clean" }))).toContain("defects: a clean key has none")
  })

  test("rejects invalid patterns, naming the field", () => {
    expect(problems(key({ defects: [defect({ file: "(" })] }))[0]).toStartWith("defects[0].file: invalid pattern")
    expect(problems(key({ defects: [defect({ all: ["ok", "["] })] }))[0]).toStartWith("defects[0].all[1]: invalid pattern")
    expect(problems(key({ defects: [defect({ all: [] })] }))).toContain("defects[0].all: a non-empty list of patterns")
    expect(problems(key({ defects: [defect({ present: { file: "x", pattern: "(" } })] }))[0]).toStartWith("defects[0].present.pattern: invalid pattern")
  })

  test("rejects duplicate ids, unknown classes, severities and origins", () => {
    expect(problems(key({ defects: [defect(), defect()] }))).toContain("defects[1].id: duplicate S1")
    expect(problems(key({ defects: [defect({ class: "omission" })] }))[0]).toStartWith("defects[0].class:")
    expect(problems(key({ defects: [defect({ expected_severity: "high" })] }))[0]).toStartWith("defects[0].expected_severity:")
    expect(problems(key({ defects: [defect({ origin: "escape:" })] }))[0]).toStartWith("defects[0].origin:")
    expect(problems(key({ defects: [defect({ origin: "escape:opsx/ref-lookup" })] }))).toEqual([])
    expect(problems(key({ defects: [defect({ id: "s1" })] }))[0]).toStartWith("defects[0].id:")
  })

  test("rejects missing and unknown fields at every level", () => {
    const { requirement: _, ...noReq } = defect()
    expect(problems(key({ defects: [noReq] }))).toContain("defects[0].requirement: required")
    expect(problems(key({ findings_source: {} }))).toContain("findings_source: unknown field")
    expect(problems(key({ defects: [defect({ extra: 1 })] }))).toContain("defects[0].extra: unknown field")
    expect(problems(key({ version: "2" }))).toContain('version: must be "1.0.0"')
    expect(problems(key({ scenario: "Recall" }))[0]).toStartWith("scenario:")
    expect(problems(key({ kind: "other" }))[0]).toStartWith("kind:")
    expect(problems([])).toEqual(["not a mapping"])
    expect(problems(key({ defects: "x" }))).toContain("defects: must be a list")
    expect(problems(key({ defects: [1] }))).toContain("defects[0]: not a mapping")
    expect(problems(key({ defects: [defect({ present: "x" })] }))).toContain("defects[0].present: a mapping with file and pattern")
    expect(problems(key({ defects: [defect({ summary: "" })] }))[0]).toStartWith("defects[0].summary:")
  })
})

describe("loading", () => {
  test("a fixture without a key has none; an unreadable key throws", () => {
    const dir = mkdtempSync(join(tmpdir(), "key-"))
    expect(loadAnswerKey(dir)).toBeNull()
    writeFileSync(join(dir, "answer-key.yaml"), "version: [")
    expect(() => loadAnswerKey(dir)).toThrow(AnswerKeyError)
    writeFileSync(join(dir, "answer-key.yaml"), JSON.stringify(key()))
    expect(readAnswerKey(join(dir, "answer-key.yaml")).scenario).toBe("recall-seeded")
  })
})
