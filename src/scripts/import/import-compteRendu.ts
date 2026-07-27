import { getTableColumns, sql } from "drizzle-orm"
import FastGlob from "fast-glob"
import { readFile } from "node:fs/promises"
import { client } from "../../db/db"
import { comptesRendusSchema, interventionsSchema, sommaireSectionsSchema } from "../../db/schema"
import { CompteRenduSchema, type CompteRendu } from "../../types/17e/compteRendu"
import { normaliserInterventions } from "../normaliser-interventions"
import { normaliserSommaire } from "../normaliser-sommaire"


const pgClient = await client


const DOSSIER_COMPTES_RENDUS = "data-json/17e/compteRendu"

const parserDateSeance = (dateSeance: number): string => {
  const chiffres = String(dateSeance)
  const annee = chiffres.slice(0, 4)
  const mois = chiffres.slice(4, 6)
  const jour = chiffres.slice(6, 8)
  return `${annee}-${mois}-${jour}`
}

type ResultatImport = {
  comptesRendus: CompteRendu[]
  erreurs: { chemin: string; message: string }[]
}

const chargerReunions = async (): Promise<ResultatImport> => {
  const chemins = await FastGlob(`${DOSSIER_COMPTES_RENDUS}/*.json`)
  const comptesRendus: CompteRendu[] = []
  const erreurs: ResultatImport["erreurs"] = []

  for (const chemin of chemins) {
    const contenuBrut = await readFile(chemin, "utf-8")
    const json: unknown = JSON.parse(contenuBrut)

    const resultat = CompteRenduSchema.safeParse(json)

    if (resultat.success) {
      comptesRendus.push(resultat.data)
    } else {
      erreurs.push({
        chemin,
        message: resultat.error.issues.map((issue: { path: PropertyKey[]; message: string }) => `${issue.path.join(".")}: ${issue.message}`).join(", "),
      })
    }
  }

  return { comptesRendus, erreurs }
}


const main = async (): Promise<void> => {
  const { comptesRendus, erreurs } = await chargerReunions()

  const cleanComptesRendus = comptesRendus
    .map((compteRendu) => compteRendu.compteRendu)
    .map((compteRendu) => ({
      uid: compteRendu.uid,
      sessionRef: compteRendu.sessionRef,
      seanceRef: compteRendu.seanceRef,
      dateSeance: parserDateSeance(compteRendu.metadonnees.dateSeance),
      dateSeanceJour: compteRendu.metadonnees.dateSeanceJour,
      journee: compteRendu.contenu.quantiemes.journee,
      diffusion: compteRendu.metadonnees.diffusion,
      etat: compteRendu.metadonnees.etat,
      heureGeneration: compteRendu.metadonnees.heureGeneration,
      legislature: compteRendu.metadonnees.legislature,
      nomFichierJo: String(compteRendu.metadonnees.nomFichierJo),
      numSeance: compteRendu.metadonnees.numSeance,
      numSeanceJour: compteRendu.metadonnees.numSeanceJour === "Unique" ? -1 : compteRendu.metadonnees.numSeanceJour,
      session: compteRendu.metadonnees.session,
      presidentSeance: compteRendu.metadonnees.sommaire.presidentSeance["#text"],
      typeAssemblee: compteRendu.metadonnees.typeAssemblee,
      validite: compteRendu.metadonnees.validite,
      version: compteRendu.metadonnees.version,
      environnement: compteRendu.metadonnees.environnement,
    }))

  const sommaireSections = comptesRendus
    .map((compteRendu) => compteRendu.compteRendu)
    .flatMap((compteRendu) =>
      normaliserSommaire(compteRendu.metadonnees.sommaire).map((section) => ({
        ...section,
        compteRenduUid: compteRendu.uid,
      }))
    )

  const { id: idCompteRendu, uid: uidCompteRendu, ...colonnesCompteRenduAMettreAJour } = getTableColumns(comptesRendusSchema)
  const setCompteRendu = Object.fromEntries(
    Object.entries(colonnesCompteRenduAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  const TAILLE_LOT = 500
  console.log(`Import de ${cleanComptesRendus.length} comptes rendus en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < cleanComptesRendus.length; i += TAILLE_LOT) {
    const lot = cleanComptesRendus.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(comptesRendusSchema)
      .values(lot)
      .onConflictDoUpdate({ target: comptesRendusSchema.uid, set: setCompteRendu })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} comptes rendus)`)
  }

  const { id: idSection, idSyceron: idSyceronSection, ...colonnesSectionAMettreAJour } = getTableColumns(sommaireSectionsSchema)
  const setSection = Object.fromEntries(
    Object.entries(colonnesSectionAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  console.log(`Import de ${sommaireSections.length} sections de sommaire en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < sommaireSections.length; i += TAILLE_LOT) {
    const lot = sommaireSections.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(sommaireSectionsSchema)
      .values(lot)
      .onConflictDoUpdate({ target: sommaireSectionsSchema.idSyceron, set: setSection })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} sections)`)
  }

  const interventions = comptesRendus
    .map((compteRendu) => compteRendu.compteRendu)
    .flatMap((compteRendu) =>
      normaliserInterventions(compteRendu.contenu).map((intervention) => ({
        ...intervention,
        compteRenduUid: compteRendu.uid,
      }))
    )

  const { id: idIntervention, idSyceron: idSyceronIntervention, ...colonnesInterventionAMettreAJour } = getTableColumns(interventionsSchema)
  const setIntervention = Object.fromEntries(
    Object.entries(colonnesInterventionAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  // Postgres limite une requête à 65535 paramètres ; interventionsSchema a ~28 colonnes.
  const TAILLE_LOT_INTERVENTIONS = 2000
  console.log(`Import de ${interventions.length} interventions en lots de ${TAILLE_LOT_INTERVENTIONS}...`)
  for (let i = 0; i < interventions.length; i += TAILLE_LOT_INTERVENTIONS) {
    const lot = interventions.slice(i, i + TAILLE_LOT_INTERVENTIONS)
    await pgClient
      .insert(interventionsSchema)
      .values(lot)
      .onConflictDoUpdate({ target: interventionsSchema.idSyceron, set: setIntervention })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT_INTERVENTIONS + 1} importé (${lot.length} interventions)`)
  }

  console.log(`${comptesRendus.length} comptes rendus validés`)
  console.log(`${erreurs.length} erreurs de validation`)

  if (erreurs.length > 0) {
    console.log("premières erreurs:")
    erreurs.slice(0, 5).forEach((erreur) => console.log(`  ${erreur.chemin}: ${erreur.message}`))
  }
}
main()