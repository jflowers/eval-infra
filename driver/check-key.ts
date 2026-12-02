/**
 * `bun run check-key`: validate an answer key and, optionally, check its
 * presence probes against a built scenario.
 *
 * Usage:
 *   bun run check-key --key FILE [--workdir DIR]
 *
 * With --workdir, every defect's probe must match there when the key is
 * seeded (the defects were planted), and must not match when it is
 * clean. A clean key has no defects of its own, so --probes FILE names
 * a seeded key whose probes must all be false in the clean workdir.
 *
 * Exit code 0 when everything holds, 1 when a probe disagrees, 2 on
 * invalid input.
 */

import { existsSync, readFileSync } from "node:fs"
import { join } from "node:path"

import { AnswerKeyError, readAnswerKey, type AnswerKey } from "./answer-key.ts"

export interface ProbeResult {
  id: string
  file: string
  present: boolean
}

/**
 * Evaluate every defect's presence probe in a workdir.
 *
 * A missing file counts as not present.
 */
export function evaluateProbes(key: AnswerKey, workdir: string): ProbeResult[] {
  return key.defects.map((d) => {
    const path = join(workdir, d.present.file)
    const present = existsSync(path) && d.present.pattern.test(readFileSync(path, "utf-8"))
    return { id: d.id, file: d.present.file, present }
  })
}

/** CLI entry; returns the exit code. */
export function main(argv: string[]): number {
  let keyPath = ""
  let workdir = ""
  let probesPath = ""
  for (let i = 0; i < argv.length; i++) {
    const v = argv[i + 1]
    switch (argv[i]) {
      case "--key": keyPath = v ?? ""; i++; break
      case "--workdir": workdir = v ?? ""; i++; break
      case "--probes": probesPath = v ?? ""; i++; break
      default:
        console.error(`check-key: unknown option ${argv[i]}`)
        return 2
    }
  }
  if (!keyPath) {
    console.error("check-key: --key is required")
    return 2
  }
  if (workdir && !existsSync(workdir)) {
    console.error(`check-key: no such workdir ${workdir}`)
    return 2
  }

  let key: AnswerKey
  let probes: AnswerKey | null = null
  try {
    key = readAnswerKey(keyPath)
    if (probesPath) probes = readAnswerKey(probesPath)
  } catch (err) {
    if (err instanceof AnswerKeyError) {
      console.error(`check-key: ${err.message}`)
      return 2
    }
    throw err
  }
  console.log(`check-key: ${keyPath}: valid ${key.kind} key, ${key.defects.length} defect(s)`)
  if (!workdir) return 0

  const source = key.kind === "seeded" ? key : probes
  if (!source) {
    console.error("check-key: a clean key needs --probes naming a seeded key to check against")
    return 2
  }
  const want = key.kind === "seeded"
  let failed = 0
  for (const r of evaluateProbes(source, workdir)) {
    const ok = r.present === want
    if (!ok) failed++
    console.log(`check-key:   ${ok ? "ok  " : "FAIL"} ${r.id} ${want ? "present" : "absent"} in ${r.file}`)
  }
  return failed > 0 ? 1 : 0
}

if (import.meta.main) process.exit(main(process.argv.slice(2)))
