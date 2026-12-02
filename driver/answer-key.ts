/**
 * Answer keys: the planted defects of an eval scenario.
 *
 * A fixture opts in to scoring by holding `answer-key.yaml`. The key
 * lists the defects deliberately planted in the scenario and the
 * patterns that decide whether a review finding is a hit. The shape is
 * documented by schemas/answer-key.schema.json; validation here mirrors
 * it without a JSON Schema dependency.
 */

import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"
import { parse as parseYaml } from "yaml"

// ── Types ────────────────────────────────────────────────────

export const SEVERITIES = ["CRITICAL", "HIGH", "MEDIUM", "LOW"] as const
export type Severity = (typeof SEVERITIES)[number]

export const DEFECT_CLASSES = [
  "missing-implementation",
  "broken-contract",
  "weakened-test",
  "stale-instruction",
  "fix-induced",
  "uncovered",
  "security",
  "gatekeeping",
] as const
export type DefectClass = (typeof DEFECT_CLASSES)[number]

/** One planted defect, with its patterns compiled (case-insensitive). */
export interface Defect {
  id: string
  summary: string
  requirement: string
  class: DefectClass
  expected_severity: Severity
  origin: string
  /** Matches the finding's file path. */
  file: RegExp
  /** Every pattern must match the finding's text. */
  all: RegExp[]
  /** Presence probe: true while the defect is in the code. */
  present: { file: string; pattern: RegExp }
}

export interface AnswerKey {
  version: "1.0.0"
  scenario: string
  kind: "seeded" | "clean"
  defects: Defect[]
}

/** Thrown when a key does not satisfy the schema; lists every problem. */
export class AnswerKeyError extends Error {
  constructor(
    readonly source: string,
    readonly problems: string[],
  ) {
    super(`invalid answer key ${source}: ${problems.join("; ")}`)
    this.name = "AnswerKeyError"
  }
}

export const ANSWER_KEY_FILE = "answer-key.yaml"

// ── Loading ──────────────────────────────────────────────────

/**
 * Load and validate a fixture's answer key.
 *
 * @param fixtureDir - Directory that may hold answer-key.yaml.
 * @returns The key, or null when the fixture has none.
 * @throws AnswerKeyError when the file is unreadable or invalid.
 */
export function loadAnswerKey(fixtureDir: string): AnswerKey | null {
  const path = join(fixtureDir, ANSWER_KEY_FILE)
  if (!existsSync(path)) return null
  return readAnswerKey(path)
}

/** Parse and validate an answer key file. */
export function readAnswerKey(path: string): AnswerKey {
  let raw: unknown
  try {
    raw = parseYaml(readFileSync(path, "utf-8"))
  } catch (err) {
    throw new AnswerKeyError(path, [`unreadable: ${err instanceof Error ? err.message : String(err)}`])
  }
  return validateAnswerKey(raw, path)
}

// ── Validation ───────────────────────────────────────────────

const KEY_FIELDS = ["version", "scenario", "kind", "defects"]
const DEFECT_FIELDS = ["id", "summary", "requirement", "class", "expected_severity", "origin", "file", "all", "present"]

/**
 * Validate a parsed answer key and compile its patterns.
 *
 * @param raw - Parsed YAML or JSON.
 * @param source - Name used in error messages.
 * @throws AnswerKeyError listing every problem found.
 */
export function validateAnswerKey(raw: unknown, source = "answer key"): AnswerKey {
  const problems: string[] = []
  if (!isObject(raw)) throw new AnswerKeyError(source, ["not a mapping"])

  checkFields(raw, KEY_FIELDS, "", problems)
  if (raw.version !== "1.0.0") problems.push(`version: must be "1.0.0"`)
  if (typeof raw.scenario !== "string" || !/^[a-z0-9][a-z0-9-]*$/.test(raw.scenario)) {
    problems.push("scenario: must match ^[a-z0-9][a-z0-9-]*$")
  }
  if (raw.kind !== "seeded" && raw.kind !== "clean") problems.push(`kind: must be "seeded" or "clean"`)

  const defects: Defect[] = []
  if (!Array.isArray(raw.defects)) {
    problems.push("defects: must be a list")
  } else {
    if (raw.kind === "seeded" && raw.defects.length === 0) problems.push("defects: a seeded key needs at least one defect")
    if (raw.kind === "clean" && raw.defects.length > 0) problems.push("defects: a clean key has none")
    const seen = new Set<string>()
    raw.defects.forEach((d, i) => {
      const defect = validateDefect(d, `defects[${i}]`, problems)
      if (!defect) return
      if (seen.has(defect.id)) problems.push(`defects[${i}].id: duplicate ${defect.id}`)
      seen.add(defect.id)
      defects.push(defect)
    })
  }

  if (problems.length > 0) throw new AnswerKeyError(source, problems)
  return { version: "1.0.0", scenario: raw.scenario as string, kind: raw.kind as AnswerKey["kind"], defects }
}

function validateDefect(raw: unknown, at: string, problems: string[]): Defect | null {
  if (!isObject(raw)) {
    problems.push(`${at}: not a mapping`)
    return null
  }
  const before = problems.length
  checkFields(raw, DEFECT_FIELDS, `${at}.`, problems)

  if (typeof raw.id !== "string" || !/^[A-Z][A-Z0-9-]*$/.test(raw.id)) problems.push(`${at}.id: must match ^[A-Z][A-Z0-9-]*$`)
  if (typeof raw.summary !== "string" || raw.summary.length < 1 || raw.summary.length > 200) {
    problems.push(`${at}.summary: 1 to 200 characters`)
  }
  if (typeof raw.requirement !== "string" || raw.requirement.length === 0) problems.push(`${at}.requirement: a requirement id or "none"`)
  if (!DEFECT_CLASSES.includes(raw.class as DefectClass)) problems.push(`${at}.class: one of ${DEFECT_CLASSES.join(", ")}`)
  if (!SEVERITIES.includes(raw.expected_severity as Severity)) problems.push(`${at}.expected_severity: one of ${SEVERITIES.join(", ")}`)
  if (typeof raw.origin !== "string" || !/^(invented|escape:[A-Za-z0-9._/-]+)$/.test(raw.origin)) {
    problems.push(`${at}.origin: "invented" or "escape:<branch>"`)
  }

  const file = compile(raw.file, `${at}.file`, problems)
  let all: RegExp[] = []
  if (!Array.isArray(raw.all) || raw.all.length === 0) {
    problems.push(`${at}.all: a non-empty list of patterns`)
  } else {
    all = raw.all.map((p, j) => compile(p, `${at}.all[${j}]`, problems)).filter((r): r is RegExp => r !== null)
  }

  let present: Defect["present"] | null = null
  if (!isObject(raw.present)) {
    problems.push(`${at}.present: a mapping with file and pattern`)
  } else {
    checkFields(raw.present, ["file", "pattern"], `${at}.present.`, problems)
    const pattern = compile(raw.present.pattern, `${at}.present.pattern`, problems)
    if (typeof raw.present.file !== "string" || raw.present.file.length === 0) problems.push(`${at}.present.file: a workdir-relative path`)
    else if (pattern) present = { file: raw.present.file, pattern }
  }

  if (problems.length > before || !file || !present) return null
  return {
    id: raw.id as string,
    summary: raw.summary as string,
    requirement: raw.requirement as string,
    class: raw.class as DefectClass,
    expected_severity: raw.expected_severity as Severity,
    origin: raw.origin as string,
    file,
    all,
    present,
  }
}

/** Report missing required fields and unknown ones (additionalProperties: false). */
function checkFields(obj: Record<string, unknown>, fields: string[], at: string, problems: string[]): void {
  for (const f of fields) if (!(f in obj)) problems.push(`${at}${f}: required`)
  for (const f of Object.keys(obj)) if (!fields.includes(f)) problems.push(`${at}${f}: unknown field`)
}

function compile(pattern: unknown, at: string, problems: string[]): RegExp | null {
  if (typeof pattern !== "string" || pattern.length === 0) {
    problems.push(`${at}: a non-empty pattern`)
    return null
  }
  try {
    return new RegExp(pattern, "i")
  } catch (err) {
    problems.push(`${at}: invalid pattern (${err instanceof Error ? err.message : String(err)})`)
    return null
  }
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value)
}
