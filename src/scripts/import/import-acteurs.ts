import { getTableColumns, sql } from "drizzle-orm"
import fastGlob from "fast-glob"
import { readFile } from "node:fs/promises"
import { client } from "../../db/db.js"
import { acteursSchema, adressesSchema } from "../../db/schema.js"
import { ActeurSchema, type Acteur, type Mandat } from "../../types/17e/acteur.js"
import { chargerMandats, importerMandats } from "./import-mandats.js"

const pgClient = await client

const DOSSIER_ACTEURS = "data-json/17e/deputes-et-organes/AMO30_tous_acteurs_tous_mandats_tous_organes_historique/acteur"

type ResultatImport = {
  acteurs: Acteur[]
  erreurs: { chemin: string; message: string }[]
}

const chargerActeurs = async (): Promise<ResultatImport> => {
  const chemins = await fastGlob(`${DOSSIER_ACTEURS}/*.json`)
  const acteurs: Acteur[] = []
  const erreurs: ResultatImport["erreurs"] = []

  for (const chemin of chemins) {
    const contenuBrut = await readFile(chemin, "utf-8")
    const json: unknown = JSON.parse(contenuBrut)

    const resultat = ActeurSchema.safeParse(json)

    if (resultat.success) {
      acteurs.push(resultat.data)
    } else {
      erreurs.push({
        chemin,
        message: resultat.error.issues.map((issue: { path: PropertyKey[]; message: string }) => `${issue.path.join(".")}: ${issue.message}`).join(", "),
      })
    }
  }

  return { acteurs, erreurs }
}

type Adresse = {
  uid: string
  typeLibelle: string
  type: number
  adresseDeRattachement: string | null
  codePostal: string | null
  complementAdresse: string | null
  intitule: string | null
  nomRue: string | null
  numeroRue: string | null
  poids: number | null
  ville: string | null
  valElec: string | null
}

export const ImportAdresses = async (adresses: Adresse[]): Promise<void> => {
  const { id, uid, ...colonnesAMettreAJour } = getTableColumns(adressesSchema)
  const set = Object.fromEntries(
    Object.entries(colonnesAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  const TAILLE_LOT = 500
  console.log(`Import de ${adresses.length} adresses en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < adresses.length; i += TAILLE_LOT) {
    const lot = adresses.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(adressesSchema)
      .values(lot)
      .onConflictDoUpdate({ target: adressesSchema.uid, set })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} adresses)`)
  }

}

const main = async (): Promise<void> => {
  const { acteurs, erreurs } = await chargerActeurs()

  const adresses: Adresse[] = []
  const mandats: Mandat[] = []

  const cleanActeurs = acteurs.map(acteur => {
    return {
      uid: acteur.acteur.uid["#text"],
      civilite: acteur.acteur.etatCivil.ident.civ?.replaceAll(".", "").trim() || null,
      nom: acteur.acteur.etatCivil.ident.nom,
      prenom: acteur.acteur.etatCivil.ident.prenom,
      alphaNom: acteur.acteur.etatCivil.ident.alpha,
      trigramme: acteur.acteur.etatCivil.ident.trigramme,
      dateNaissance: acteur.acteur.etatCivil.infoNaissance.dateNais,
      departementNaissance: acteur.acteur.etatCivil.infoNaissance.depNais,
      paysNaissance: acteur.acteur.etatCivil.infoNaissance.paysNais,
      villeNaissance: acteur.acteur.etatCivil.infoNaissance.villeNais,
      deces: acteur.acteur.etatCivil.dateDeces,
      profession: acteur.acteur.profession.libelleCourant,
      familleSocProc: acteur.acteur.profession.socProcINSEE.famSocPro,
      categorieSocProc: acteur.acteur.profession.socProcINSEE.catSocPro,
      uriHATVP: acteur.acteur.uri_hatvp,
      adressesUIDS: acteur.acteur.adresses?.adresse?.map(adresse => {
        adresses.push({
          uid: adresse.uid,
          typeLibelle: adresse.typeLibelle,
          type: adresse.type,
          adresseDeRattachement: adresse.adresseDeRattachement,
          codePostal: adresse.codePostal?.toString() || null,
          complementAdresse: adresse.complementAdresse || null,
          intitule: adresse.intitule || null,
          nomRue: adresse.nomRue || null,
          numeroRue: adresse.numeroRue?.toString() || null,
          poids: adresse.poids,
          ville: adresse.ville || null,
          valElec: adresse.valElec?.toString() || null,
        })
        return adresse.uid
      }).join(",") || null,
      mandatsUIDS: acteur.acteur.mandats?.mandat?.map(mandat => {
        mandats.push(mandat)
        return mandat.uid
      }).join(",") || null
    }
  })

  const { id, uid, ...colonnesAMettreAJour } = getTableColumns(acteursSchema)
  const set = Object.fromEntries(
    Object.entries(colonnesAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  const TAILLE_LOT = 500
  console.log(`Import de ${cleanActeurs.length} acteurs en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < cleanActeurs.length; i += TAILLE_LOT) {
    const lot = cleanActeurs.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(acteursSchema)
      .values(lot)
      .onConflictDoUpdate({ target: acteursSchema.uid, set })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} acteurs)`)
  }

  console.log(`${acteurs.length} acteurs validés`)
  console.log(`${erreurs.length} erreurs de validation`)

  if (erreurs.length > 0) {
    console.log("premières erreurs:")
    erreurs.slice(0, 5).forEach((erreur) => console.log(`  ${erreur.chemin}: ${erreur.message}`))
  }

  const { mandats: mandatsGeGaGevi, erreurs: erreursMandats } = await chargerMandats()

  await importerMandats(mandatsGeGaGevi)

  await ImportAdresses(adresses)

  console.log(`${mandatsGeGaGevi.length} mandats validés`)
  console.log(`${erreursMandats.length} erreurs de validation`)

  if (erreursMandats.length > 0) {
    console.log("premières erreurs:")
    erreursMandats.slice(0, 5).forEach((erreur) => console.log(`  index ${erreur.index}: ${erreur.message}`))
  }
}

main()