import { getTableColumns, sql } from "drizzle-orm"
import FastGlob from "fast-glob"
import { readFile } from "node:fs/promises"
import { client } from "../../db/db"
import { deportSchema } from "../../db/schema"
import { DeportSchema, type Deport } from "../../types/17e/deport"


const pgClient = await client


const DOSSIER_DEPORTS = "data-json/17e/deputes-et-organes/AMO30_tous_acteurs_tous_mandats_tous_organes_historique/deport"

type ResultatImport = {
  deports: Deport[]
  erreurs: { chemin: string; message: string }[]
}

const chargerDeports = async (): Promise<ResultatImport> => {
  const chemins = await FastGlob(`${DOSSIER_DEPORTS}/*.json`)
  const deports: Deport[] = []
  const erreurs: ResultatImport["erreurs"] = []

  for (const chemin of chemins) {
    const contenuBrut = await readFile(chemin, "utf-8")
    const json: unknown = JSON.parse(contenuBrut)

    const resultat = DeportSchema.safeParse(json)

    if (resultat.success) {
      deports.push(resultat.data)
    } else {
      erreurs.push({
        chemin,
        message: resultat.error.issues.map((issue: { path: PropertyKey[]; message: string }) => `${issue.path.join(".")}: ${issue.message}`).join(", "),
      })
    }
  }

  return { deports, erreurs }
}


const main = async (): Promise<void> => {
  const { deports, erreurs } = await chargerDeports()
  let maxlength = 0

  const cleanDeports = deports
    .map(d => d.deport[0])
    .map(deport => ({
      uid: deport.uid,
      refActeur: deport.refActeur,
      legislature: deport.legislature,
      chronotag: deport.chronotag,
      dateCreation: deport.dateCreation.toISOString().split("T")[0],
      datePublication: deport.datePublication?.toISOString().split("T")[0] ?? null,
      porteeCode: deport.portee.code,
      porteeLibelle: deport.portee.libelle,
      lectureCode: deport.lecture.code,
      lectureLibelle: deport.lecture.libelle,
      instanceCode: deport.instance.code,
      instanceLibelle: deport.instance.libelle,
      cibleTypeCode: deport.cible.type.code,
      cibleTypeLibelle: deport.cible.type.libelle,
      cibleRef: deport.cible.referenceTextuelle,
      explication: deport.explication,
    }))

  const { id, uid, ...colonnesAMettreAJour } = getTableColumns(deportSchema)
  const set = Object.fromEntries(
    Object.entries(colonnesAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  const TAILLE_LOT = 500
  console.log(`Import de ${cleanDeports.length} organes en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < cleanDeports.length; i += TAILLE_LOT) {
    const lot = cleanDeports.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(deportSchema)
      .values(lot)
      .onConflictDoUpdate({ target: deportSchema.uid, set })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} organes)`)
  }

  console.log(`longueur maximale d'un deport: ${maxlength}`)
  console.log(`${deports.length} deports validés`)
  console.log(`${erreurs.length} erreurs de validation`)

  if (erreurs.length > 0) {
    console.log("premières erreurs:")
    erreurs.slice(0, 5).forEach((erreur) => console.log(`  ${erreur.chemin}: ${erreur.message}`))
  }
}
main()