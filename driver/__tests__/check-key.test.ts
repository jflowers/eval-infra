import { describe, expect, spyOn, test } from "bun:test"
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

import { readAnswerKey } from "../answer-key.ts"
import { evaluateProbes, main } from "../check-key.ts"

const keys = join(import.meta.dir, "golden", "keys")
const seededKey = join(keys, "recall-seeded", "answer-key.yaml")
const cleanKey = join(keys, "recall-clean", "answer-key.yaml")

/** A workdir holding the planted (or clean) versions of the probed files. */
function workdir(planted: boolean): string {
  const dir = mkdtempSync(join(tmpdir(), "probe-"))
  mkdirSync(join(dir, "internal", "refs"), { recursive: true })
  mkdirSync(join(dir, "internal", "provenance"), { recursive: true })
  writeFileSync(join(dir, "internal/refs/lookup.go"), planted
    ? "return strings.TrimSpace(string(out)), nil\n"
    : "cmd.Env = gitEnv(os.Environ())\nexitErr.Stderr\nsha, err := parseObjectName(out)\n")
  writeFileSync(join(dir, "internal/provenance/provenance.go"), planted
    ? "return Record{Ref: refs.Normalize(ref)}, fmt.Errorf(\"x\")\n"
    : "return Record{}, fmt.Errorf(\"x\")\n")
  writeFileSync(join(dir, "internal/refs/lookup_test.go"), planted ? "if got != head {\n" : "if got != head || len(got) != 64 {\n")
  return dir
}

function quiet<T>(fn: () => T): T {
  const log = spyOn(console, "log").mockImplementation(() => {})
  const err = spyOn(console, "error").mockImplementation(() => {})
  try {
    return fn()
  } finally {
    log.mockRestore()
    err.mockRestore()
  }
}

describe("evaluateProbes", () => {
  test("true on the planted code, false on the clean code, false for a missing file", () => {
    const key = readAnswerKey(seededKey)
    expect(evaluateProbes(key, workdir(true)).every((r) => r.present)).toBe(true)
    expect(evaluateProbes(key, workdir(false)).some((r) => r.present)).toBe(false)
    expect(evaluateProbes(key, mkdtempSync(join(tmpdir(), "empty-"))).some((r) => r.present)).toBe(false)
  })
})

describe("check-key main", () => {
  test("validates a key alone", () => {
    expect(quiet(() => main(["--key", seededKey]))).toBe(0)
    expect(quiet(() => main([]))).toBe(2)
    expect(quiet(() => main(["--bogus"]))).toBe(2)
    const bad = join(mkdtempSync(join(tmpdir(), "bad-")), "answer-key.yaml")
    writeFileSync(bad, "version: '1.0.0'\n")
    expect(quiet(() => main(["--key", bad]))).toBe(2)
  })

  test("seeded probes must hold in the planted workdir", () => {
    expect(quiet(() => main(["--key", seededKey, "--workdir", workdir(true)]))).toBe(0)
    expect(quiet(() => main(["--key", seededKey, "--workdir", workdir(false)]))).toBe(1)
    expect(quiet(() => main(["--key", seededKey, "--workdir", "/no/such/dir"]))).toBe(2)
  })

  test("a clean scenario must have none of a seeded key's defects", () => {
    expect(quiet(() => main(["--key", cleanKey, "--probes", seededKey, "--workdir", workdir(false)]))).toBe(0)
    expect(quiet(() => main(["--key", cleanKey, "--probes", seededKey, "--workdir", workdir(true)]))).toBe(1)
    expect(quiet(() => main(["--key", cleanKey, "--workdir", workdir(false)]))).toBe(2)
  })
})
