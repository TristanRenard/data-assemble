import { getTableColumns, sql } from "drizzle-orm"
import { readFile } from "node:fs/promises"
import { client } from "../../db/db.js"
import { mandatsSchema } from "../../db/schema.js"
import type { MandatElement } from "../../types/17e/mandat.js"
import { MandatElementSchema } from "../../types/17e/mandat.js"

const FICHIER_MANDATS = "data-json/17e/mandats/mandats_ge_ga_gevi_excel.json"

export type ResultatChargementMandats = {
  mandats: MandatElement[]
  erreurs: { index: number; message: string }[]
}

export const chargerMandats = async (): Promise<ResultatChargementMandats> => {
  const contenuBrut = await readFile(FICHIER_MANDATS, "utf-8")
  const json: unknown = JSON.parse(contenuBrut)

  if (!Array.isArray(json)) {
    throw new Error(`${FICHIER_MANDATS} ne contient pas un tableau`)
  }

  const mandats: MandatElement[] = []
  const erreurs: ResultatChargementMandats["erreurs"] = []

  json.forEach((entree, index) => {
    const resultat = MandatElementSchema.safeParse(entree)

    if (resultat.success) {
      mandats.push(resultat.data)
    } else {
      erreurs.push({
        index,
        message: resultat.error.issues.map((issue) => `${issue.path.join(".")}: ${issue.message}`).join(", "),
      })
    }
  })

  return { mandats, erreurs }
}

export const importerMandats = async (mandats: MandatElement[]): Promise<void> => {
  const pgClient = await client

  const cleanMandats = mandats.map(mandat => ({
    uid: mandat["Identifiant de la nomination"],
    deputeUid: mandat["Identifiant du député"],
    deputeNomComplet: mandat["Prénom et nom du député"],
    organeUid: mandat["Identifiant de l'organe"],
    organeType: mandat["Type de l'organe"],
    organeLibelle: mandat["Libellé de l'organe"],
    dateDebut: mandat["Début de la nomination"] || null,
    dateFin: mandat["Fin de la nomination"] || null,
    qualite: mandat["Qualité de la nomination"],
  }))

  const { id, uid, ...colonnesAMettreAJour } = getTableColumns(mandatsSchema)
  const set = Object.fromEntries(
    Object.entries(colonnesAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  const TAILLE_LOT = 500
  console.log(`Import de ${cleanMandats.length} mandats en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < cleanMandats.length; i += TAILLE_LOT) {
    const lot = cleanMandats.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(mandatsSchema)
      .values(lot)
      .onConflictDoUpdate({ target: mandatsSchema.uid, set })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} mandats)`)
  }
}

const main = async (): Promise<void> => {
  const { mandats, erreurs } = await chargerMandats()

  await importerMandats(mandats)

  console.log(`${mandats.length} mandats validés`)
  console.log(`${erreurs.length} erreurs de validation`)

  if (erreurs.length > 0) {
    console.log("premières erreurs:")
    erreurs.slice(0, 5).forEach((erreur) => console.log(`  index ${erreur.index}: ${erreur.message}`))
  }
}

const estAppelDirectement = process.argv[1]?.endsWith("import-mandats.ts")
if (estAppelDirectement) {
  main()
}
