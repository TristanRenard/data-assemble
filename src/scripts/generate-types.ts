import { mkdir, readdir, readFile, writeFile } from "node:fs/promises"
import { join } from "node:path"
import { InputData, jsonInputForTargetLanguage, quicktype } from "quicktype-core"

const LEGISLATURE = "17e"
const BASE_DIR = `data-json/${LEGISLATURE}`
const OUTPUT_DIR = `src/types/${LEGISLATURE}`
const ENUM_VALUE_THRESHOLD = 15
const IGNORED_NAMES = new Set([".DS_Store"])

type EntityDefinition = {
  name: string
  rootDirs: string[]
  sampleSize: number
}

const definitions: EntityDefinition[] = [
  {
    name: "Acteur",
    rootDirs: [
      "deputes-et-organes/AMO10_deputes_actifs_mandats_actifs_organes/acteur",
      "deputes-et-organes/AMO20_dep_sen_min_tous_mandats_et_organes/acteur",
      "deputes-et-organes/AMO30_tous_acteurs_tous_mandats_tous_organes_historique/acteur",
    ],
    sampleSize: 30000,
  },
  {
    name: "Organe",
    rootDirs: [
      "deputes-et-organes/AMO10_deputes_actifs_mandats_actifs_organes/organe",
      "deputes-et-organes/AMO20_dep_sen_min_tous_mandats_et_organes/organe",
      "deputes-et-organes/AMO30_tous_acteurs_tous_mandats_tous_organes_historique/organe",
    ],
    sampleSize: 30000,
  },
  {
    name: "Deport",
    rootDirs: [
      "deputes-et-organes/AMO10_deputes_actifs_mandats_actifs_organes/deport",
      "deputes-et-organes/AMO30_tous_acteurs_tous_mandats_tous_organes_historique/deport",
    ],
    sampleSize: 10000,
  },
  { name: "Amendement", rootDirs: ["amendements"], sampleSize: 20000 },
  { name: "CompteRendu", rootDirs: ["compteRendu"], sampleSize: 20000 },
  { name: "DossierLegislatif", rootDirs: ["dossiers parlementaires/dossierParlementaire"], sampleSize: 30000 },
  { name: "DossierDocument", rootDirs: ["dossiers parlementaires/document"], sampleSize: 30000 },
  { name: "QuestionEcrite", rootDirs: ["questions/Questions_ecrites"], sampleSize: 30000 },
  { name: "QuestionGouvernement", rootDirs: ["questions/Questions_gouvernement"], sampleSize: 20000 },
  { name: "QuestionOraleSansDebat", rootDirs: ["questions/Questions_orales_sans_debat"], sampleSize: 20000 },
  { name: "Vote", rootDirs: ["votes"], sampleSize: 30000 },
  { name: "AgendaReunion", rootDirs: ["agenda/reunion"], sampleSize: 30000 },
  { name: "Mandat", rootDirs: ["mandats"], sampleSize: 100 },
]

// Custom iterative walker instead of fast-glob. fast-glob's "**" recursive
// pattern blew the call stack on the amendements tree (deeply nested, tens
// of thousands of files across thousands of subdirectories). An earlier
// readdir-based walker used function recursion instead, which worked in
// isolation but still blew the call stack once run later in the same
// process (after other definitions had already been processed, leaving
// less stack headroom available). Using an explicit stack instead of
// recursive calls avoids growing the call stack altogether, regardless of
// tree depth/breadth or prior stack usage in the process.
const findFilesRecursive = async (directory: string): Promise<string[]> => {
  const accumulator: string[] = []
  const pending: string[] = [directory]

  while (pending.length > 0) {
    const currentDir = pending.pop() as string
    const entries = await readdir(currentDir, { withFileTypes: true })

    for (const entry of entries) {
      if (IGNORED_NAMES.has(entry.name)) continue
      const fullPath = join(currentDir, entry.name)

      if (entry.isDirectory()) {
        pending.push(fullPath)
      } else if (entry.name.endsWith(".json")) {
        accumulator.push(fullPath)
      }
    }
  }

  return accumulator
}

const shuffleAndLimit = (paths: string[], limit: number): string[] => {
  if (paths.length <= limit) return paths
  const copy = [...paths]
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy.slice(0, limit)
}

// quicktype infers z.enum(...) from whatever values it happens to see in the
// sample. Small, stable enums (vote type codes, civility codes) are fine as-is,
// but wide-ranging reference lists (organ types, profession categories) will
// almost certainly contain values the sample never saw. Rather than trusting a
// sample-derived enum for those, fall back to a plain string once the observed
// cardinality crosses a threshold.
const relaxOversizedEnums = (code: string, threshold: number): string => {
  return code.replace(/z\.enum\(\[([^\]]+)\]\)/g, (match, values: string) => {
    const valueCount = values.split(",").filter((value) => value.trim().length > 0).length
    return valueCount > threshold ? "z.string()" : match
  })
}

const generateSchema = async (definition: EntityDefinition): Promise<void> => {
  const allPaths: string[] = []

  for (const rootDir of definition.rootDirs) {
    const fullRootDir = join(BASE_DIR, rootDir)
    const matches = await findFilesRecursive(fullRootDir)
    for (const match of matches) allPaths.push(match)
  }

  if (allPaths.length === 0) {
    console.log(`[${definition.name}] no files found, skipping`)
    return
  }

  const sample = shuffleAndLimit(allPaths, definition.sampleSize)
  console.log(`[${definition.name}] ${allPaths.length} files found, using ${sample.length}`)

  const jsonSamples: string[] = []
  for (const path of sample) {
    const content = await readFile(path, "utf-8")
    jsonSamples.push(content)
  }

  const jsonInput = jsonInputForTargetLanguage("typescript-zod")
  await jsonInput.addSource({ name: definition.name, samples: jsonSamples })

  const inputData = new InputData()
  inputData.addInput(jsonInput)

  const result = await quicktype({
    inputData,
    lang: "typescript-zod",
    rendererOptions: { "just-types": "false" },
    combineClasses: false,
  })

  const rawOutput = result.lines.join("\n")
  const finalOutput = relaxOversizedEnums(rawOutput, ENUM_VALUE_THRESHOLD)

  const outputPath = join(OUTPUT_DIR, `${definition.name.charAt(0).toLowerCase()}${definition.name.slice(1)}.ts`)
  await writeFile(outputPath, finalOutput)
  console.log(`[${definition.name}] written to ${outputPath}`)
}

const main = async (): Promise<void> => {
  await mkdir(OUTPUT_DIR, { recursive: true })

  for (const definition of definitions) {
    try {
      await generateSchema(definition)
    } catch (error) {
      console.error(`[${definition.name}] error:`, error instanceof Error ? error.message : error)
    }
  }

  console.log("done")
}

main()