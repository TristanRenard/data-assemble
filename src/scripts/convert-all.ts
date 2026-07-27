import { XMLParser } from "fast-xml-parser"
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises"
import { dirname, extname, join, relative } from "node:path"
import Papa from "papaparse"

const DATA_DIR = "data"
const OUTPUT_DIR = "data-json"
const IGNORED_NAMES = new Set([".DS_Store", ".git"])

// Elements that should always be arrays, regardless of source format
// (XML via fast-xml-parser's isArray, or native JSON from the AN which has
// the same singular/plural inconsistency on repeatable fields).
const ALWAYS_ARRAY_ELEMENTS = new Set([
  "adresse",
  "mandat",
  "organe",
  "deport",
  "acteurRef",
  "division",
  "representation",
])

const xmlParser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  isArray: (tagName) => ALWAYS_ARRAY_ELEMENTS.has(tagName),
})

type ConversionError = { path: string; message: string }

const findAllFiles = async (
  directory: string,
  accumulator: string[] = []
): Promise<string[]> => {
  const entries = await readdir(directory, { withFileTypes: true })

  for (const entry of entries) {
    if (IGNORED_NAMES.has(entry.name)) continue
    const fullPath = join(directory, entry.name)

    if (entry.isDirectory()) {
      await findAllFiles(fullPath, accumulator)
    } else {
      accumulator.push(fullPath)
    }
  }

  return accumulator
}

// Handles both attribute-key conventions: our own XML-parsed output
// ("@_xsi:nil", via fast-xml-parser's attributeNamePrefix) and the AN's
// native JSON exports ("@xsi:nil", no underscore).
const isXsiNilMarker = (record: Record<string, unknown>): boolean => {
  const nilValue = record["@_xsi:nil"] ?? record["@xsi:nil"]
  return nilValue === "true" || nilValue === true
}

const normalizeXsiNil = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    return value.map(normalizeXsiNil)
  }

  if (value !== null && typeof value === "object") {
    const record = value as Record<string, unknown>

    if (isXsiNilMarker(record)) {
      return null
    }

    const result: Record<string, unknown> = {}
    for (const [key, nestedValue] of Object.entries(record)) {
      result[key] = normalizeXsiNil(nestedValue)
    }
    return result
  }

  return value
}

// JSON sources don't go through fast-xml-parser's isArray, so the same
// singular/plural inconsistency has to be fixed by hand here.
const normalizeAlwaysArrayFields = (value: unknown): unknown => {
  if (Array.isArray(value)) {
    return value.map(normalizeAlwaysArrayFields)
  }

  if (value !== null && typeof value === "object") {
    const record = value as Record<string, unknown>
    const result: Record<string, unknown> = {}

    for (const [key, nestedValue] of Object.entries(record)) {
      const normalizedNested = normalizeAlwaysArrayFields(nestedValue)

      if (ALWAYS_ARRAY_ELEMENTS.has(key) && normalizedNested !== null && !Array.isArray(normalizedNested)) {
        result[key] = [normalizedNested]
      } else {
        result[key] = normalizedNested
      }
    }

    return result
  }

  return value
}

const convertContent = (rawContent: string, extension: string): unknown | null => {
  if (extension === ".xml") {
    const parsed = xmlParser.parse(rawContent)
    return normalizeAlwaysArrayFields(normalizeXsiNil(parsed))
  }
  if (extension === ".json") {
    const parsed = JSON.parse(rawContent)
    return normalizeAlwaysArrayFields(normalizeXsiNil(parsed))
  }
  if (extension === ".csv") {
    const { data } = Papa.parse<Record<string, string>>(rawContent, {
      header: true,
      skipEmptyLines: true,
    })
    return data
  }
  return null
}

const main = async (): Promise<void> => {
  console.log("scanning files...")
  const allFiles = await findAllFiles(DATA_DIR)
  console.log(`${allFiles.length} files found`)

  const errors: ConversionError[] = []
  let converted = 0
  let skipped = 0

  for (const [index, sourcePath] of allFiles.entries()) {
    const extension = extname(sourcePath).toLowerCase()

    try {
      const rawContent = await readFile(sourcePath, extension === ".csv" ? "latin1" : "utf-8")
      const json = convertContent(rawContent, extension)

      if (json === null) {
        skipped++
        continue
      }

      const relativePath = relative(DATA_DIR, sourcePath)
      const outputPath = join(OUTPUT_DIR, relativePath).replace(/\.(xml|csv)$/i, ".json")

      await mkdir(dirname(outputPath), { recursive: true })
      await writeFile(outputPath, JSON.stringify(json))
      converted++
    } catch (error) {
      errors.push({
        path: sourcePath,
        message: error instanceof Error ? error.message : String(error),
      })
    }

    if ((index + 1) % 2000 === 0) {
      console.log(`${index + 1}/${allFiles.length} processed (${converted} ok, ${errors.length} errors)`)
    }
  }

  console.log(`done: ${converted} converted, ${skipped} skipped, ${errors.length} errors`)

  if (errors.length > 0) {
    await writeFile(join(OUTPUT_DIR, "_errors.json"), JSON.stringify(errors, null, 2))
    console.log(`error details in ${OUTPUT_DIR}/_errors.json`)
  }
}

main()