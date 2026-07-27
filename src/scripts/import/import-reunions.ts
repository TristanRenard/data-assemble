import { getTableColumns, sql } from "drizzle-orm"
import FastGlob from "fast-glob"
import { readFile } from "node:fs/promises"
import { client } from "../../db/db"
import { reunionSchema } from "../../db/schema"
import { ReunionSchema, type InfosReunionsInternationale, type Participants, type Reunion } from "../../types/17e/agendaReunion"


const pgClient = await client


const DOSSIER_REUNIONS = "data-json/17e/agenda/reunion"

const formaterPersonnesAuditionnees = (
  personnesAuditionnees: Participants["personnesAuditionnees"] | undefined
): string | undefined => {
  if (personnesAuditionnees === undefined || typeof personnesAuditionnees === "string") {
    return personnesAuditionnees
  }

  const { personneAuditionnee } = personnesAuditionnees
  return Array.isArray(personneAuditionnee) ? personneAuditionnee.join(", ") : personneAuditionnee
}

const formaterListePays = (
  listePays: InfosReunionsInternationale["listePays"] | undefined
): string | undefined | null => {
  if (!listePays) {
    return listePays
  }

  const { paysRef } = listePays
  return Array.isArray(paysRef) ? paysRef.join(", ") : paysRef
}

type ResultatImport = {
  reunions: Reunion[]
  erreurs: { chemin: string; message: string }[]
}

const chargerReunions = async (): Promise<ResultatImport> => {
  const chemins = await FastGlob(`${DOSSIER_REUNIONS}/*.json`)
  const reunions: Reunion[] = []
  const erreurs: ResultatImport["erreurs"] = []

  for (const chemin of chemins) {
    const contenuBrut = await readFile(chemin, "utf-8")
    const json: unknown = JSON.parse(contenuBrut)

    const resultat = ReunionSchema.safeParse((json as { reunion?: unknown })?.reunion)

    if (resultat.success) {
      reunions.push(resultat.data)
    } else {
      erreurs.push({
        chemin,
        message: resultat.error.issues.map((issue: { path: PropertyKey[]; message: string }) => `${issue.path.join(".")}: ${issue.message}`).join(", "),
      })
    }
  }

  return { reunions, erreurs }
}


const main = async (): Promise<void> => {
  const { reunions, erreurs } = await chargerReunions()
  let maxlength = 0

  const cleanReunions = reunions
    .map(reunion => ({
      uid: reunion.uid,
      dateDebut: reunion.timeStampDebut,
      dateFin: reunion.timeStampFin,
      lieuRef: reunion.lieu?.lieuRef,
      lieuLibelle: reunion.lieu?.libelleLong.toString(),
      creation: reunion.cycleDeVie.chrono.creation.toISOString().split("T")[0],
      cloture: reunion.cycleDeVie.chrono.cloture?.toISOString().split("T")[0] ?? null,
      etat: reunion.cycleDeVie.etat,
      demandeur: reunion.demandeur,
      organeReuniRef: reunion.organeReuniRef,
      participantsInternes: reunion.participants?.participantsInternes,
      personnesAuditionnees: formaterPersonnesAuditionnees(reunion.participants?.personnesAuditionnees),
      ODJconvocation: reunion.ODJ?.convocationODJ?.item && [reunion.ODJ?.convocationODJ?.item].flat(),
      ODJresume: reunion.ODJ?.resumeODJ?.item && [reunion.ODJ?.resumeODJ?.item].flat(),
      ODJpoint: reunion.ODJ?.pointsODJ,
      visio: reunion.visioConference,
      reunionInternationale: reunion.infosReunionsInternationale?.estReunionInternationale,
      listePays: formaterListePays(reunion.infosReunionsInternationale?.listePays),
      sessionRef: reunion.sessionRef,
      captationVideo: reunion.captationVideo,
      format: reunion.formatReunion,
      identifiants: reunion.identifiants,
      ouverturePresse: reunion.ouverturePresse,
      typeReunion: reunion.typeReunion,
    }))

  const { id, uid, ...colonnesAMettreAJour } = getTableColumns(reunionSchema)
  const set = Object.fromEntries(
    Object.entries(colonnesAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  const TAILLE_LOT = 500
  console.log(`Import de ${cleanReunions.length} organes en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < cleanReunions.length; i += TAILLE_LOT) {
    const lot = cleanReunions.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(reunionSchema)
      .values(lot)
      .onConflictDoUpdate({ target: reunionSchema.uid, set })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} organes)`)
  }

  console.log(`longueur maximale d'un deport: ${maxlength}`)
  console.log(`${reunions.length} deports validés`)
  console.log(`${erreurs.length} erreurs de validation`)

  if (erreurs.length > 0) {
    console.log("premières erreurs:")
    erreurs.slice(0, 5).forEach((erreur) => console.log(`  ${erreur.chemin}: ${erreur.message}`))
  }
}
main()