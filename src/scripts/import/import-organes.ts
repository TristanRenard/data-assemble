import { getTableColumns, sql } from "drizzle-orm"
import FastGlob from "fast-glob"
import { readFile } from "node:fs/promises"
import { client } from "../../db/db"
import { organesSchema } from "../../db/schema"
import { OrganeSchema, type Organe } from "../../types/17e/organe"
import { getNuance } from "../../utils/getNuance"


const pgClient = await client


const DOSSIER_ORGANES = "data-json/17e/deputes-et-organes/AMO30_tous_acteurs_tous_mandats_tous_organes_historique/organe"

type ResultatImport = {
  organes: Organe[]
  erreurs: { chemin: string; message: string }[]
}

const chargerOrganes = async (): Promise<ResultatImport> => {
  const chemins = await FastGlob(`${DOSSIER_ORGANES}/*.json`)
  const organes: Organe[] = []
  const erreurs: ResultatImport["erreurs"] = []

  for (const chemin of chemins) {
    const contenuBrut = await readFile(chemin, "utf-8")
    const json: unknown = JSON.parse(contenuBrut)

    const resultat = OrganeSchema.safeParse(json)

    if (resultat.success) {
      organes.push(resultat.data)
    } else {
      erreurs.push({
        chemin,
        message: resultat.error.issues.map((issue: { path: PropertyKey[]; message: string }) => `${issue.path.join(".")}: ${issue.message}`).join(", "),
      })
    }
  }

  return { organes, erreurs }
}


const main = async (): Promise<void> => {
  const { organes, erreurs } = await chargerOrganes()
  let maxlength = 0

  const cleanOrganes = organes
    .map(o => o.organe[0])
    .map(organe => ({
      ...organe,
      type: organe["@_xsi:type"].split("_")[0].replace(/([A-Z])/g, " $1").toLowerCase().trim(),
    }))
    .map(organe => {
      const nuance = organe.legislature ? getNuance(organe.libelleAbrege, organe.legislature) : null

      return {
        uid: organe.uid,
        codeType: organe.codeType,
        type: organe.type,
        libelle: organe.libelle,
        libelleEdition: organe.libelleEdition,
        libelleAbrev: organe.libelleAbrev?.toString(),
        libelleAbrege: organe.libelleAbrege,

        numero: organe.numero,
        legislature: organe.legislature,
        regime: organe.regime,

        dateDebut: organe.viMoDe.dateDebut,
        dateAgrement: organe.viMoDe.dateAgrement,
        dateFin: organe.viMoDe.dateFin,

        organeParentUid: organe.organeParent,
        organePrecedentRef: organe.organePrecedentRef,

        lieuRegionLibelle: organe.lieu?.region.libelle,
        lieuRegionType: organe.lieu?.region.type,
        LieuDepartementLibelle: organe.lieu?.departement.libelle,
        LieuDepartementCodeNatureDep: organe.lieu?.departement.codeNatureDep,
        LieuDepartementCode: organe.lieu?.departement.code?.toString(),
        listePays: organe.listePays
          ? Array.isArray(organe.listePays.paysRef)
            ? organe.listePays.paysRef.join(",")
            : organe.listePays.paysRef
          : null,

        secretariat1: organe.secretariat?.secretaire01,
        secretariat2: organe.secretariat?.secretaire02,
        couleur: organe.couleurAssociee,
        siteInternet: organe.siteInternet,
        regimeJuridique: organe.regimeJuridique,
        presence: organe.preseance,
        reunionsAnnuelles: organe.nombreReunionsAnnuelles,
        positionPolitique: organe.positionPolitique,
        nuance: nuance?.nuance,
        nuanceAbrege: nuance?.nuanceAbrege,
        nuanceLibelle: nuance?.nuanceLibelle,
      }
    })

  const { id, uid, ...colonnesAMettreAJour } = getTableColumns(organesSchema)
  const set = Object.fromEntries(
    Object.entries(colonnesAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  const TAILLE_LOT = 500
  console.log(`Import de ${cleanOrganes.length} organes en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < cleanOrganes.length; i += TAILLE_LOT) {
    const lot = cleanOrganes.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(organesSchema)
      .values(lot)
      .onConflictDoUpdate({ target: organesSchema.uid, set })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} organes)`)
  }

  console.log(`longueur maximale d'un organe: ${maxlength}`)
  console.log(`${organes.length} organes validés`)
  console.log(`${erreurs.length} erreurs de validation`)

  if (erreurs.length > 0) {
    console.log("premières erreurs:")
    erreurs.slice(0, 5).forEach((erreur) => console.log(`  ${erreur.chemin}: ${erreur.message}`))
  }
}
main()