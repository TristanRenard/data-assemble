import { getTableColumns, sql } from "drizzle-orm"
import FastGlob from "fast-glob"
import { readFile } from "node:fs/promises"
import { client } from "../../db/db"
import { actesLegislatifsSchema, dossiersLegislatifsSchema, projetdeLoisDeFinancesSchema } from "../../db/schema"
import {
  DossierLegislatifSchema,
  type ActeLegislatif1,
  type ActeLegislatif2,
  type ActeLegislatif3,
  type ActeLegislatif4,
  type ActeLegislatif5,
  type ActeLegislatif6,
  type ActeLegislatif7,
  type AmbitiousActeLegislatif,
  type BraggadociousActeLegislatif,
  type CunningActeLegislatif,
  type DossierLegislatif,
  type FluffyActeLegislatif,
  type FriskyActeLegislatif,
  type HilariousActeLegislatif,
  type IndecentActeLegislatif,
  type IndigoActeLegislatif,
  type MagentaActeLegislatif,
  type MischievousActeLegislatif,
  type MissionElement,
  type PurpleActeLegislatif,
  type RapporteursRapporteurClass,
  type StickyActeLegislatif,
  type TentacledActeLegislatif,
} from "../../types/17e/dossierLegislatif"


const pgClient = await client


const DOSSIERS_PARLEMENTAIRES = "data-json/17e/dossiers parlementaires/dossierParlementaire"

const TAILLE_LOT_DOSSIERS_LEGISLATIFS = 500
const TAILLE_LOT_PROJETS_LOI_FINANCES = 500
const TAILLE_LOT_ACTES_LEGISLATIFS = 1500

type ResultatImport = {
  dossiers: DossierLegislatif[]
  erreurs: { chemin: string; message: string }[]
}

const chargerDossiers = async (): Promise<ResultatImport> => {
  const chemins = await FastGlob(`${DOSSIERS_PARLEMENTAIRES}/*.json`)
  const dossiers: DossierLegislatif[] = []
  const erreurs: ResultatImport["erreurs"] = []

  for (const chemin of chemins) {
    const contenuBrut = await readFile(chemin, "utf-8")
    const json: unknown = JSON.parse(contenuBrut)

    const resultat = DossierLegislatifSchema.safeParse(json)

    if (resultat.success) {
      dossiers.push(resultat.data)
    } else {
      erreurs.push({
        chemin,
        message: resultat.error.issues.map((issue: { path: PropertyKey[]; message: string }) => `${issue.path.join(".")}: ${issue.message}`).join(", "),
      })
    }
  }

  return { dossiers, erreurs }
}

type ActeursInitiateurs = {
  acteurRef: string[]
  mandatRef: string
}

type ActeLegislatifUnion =
  | ActeLegislatif1
  | ActeLegislatif2
  | ActeLegislatif3
  | ActeLegislatif4
  | ActeLegislatif5
  | ActeLegislatif6
  | ActeLegislatif7
  | AmbitiousActeLegislatif
  | BraggadociousActeLegislatif
  | CunningActeLegislatif
  | FluffyActeLegislatif
  | FriskyActeLegislatif
  | HilariousActeLegislatif
  | IndecentActeLegislatif
  | IndigoActeLegislatif
  | MagentaActeLegislatif
  | MischievousActeLegislatif
  | PurpleActeLegislatif
  | StickyActeLegislatif
  | TentacledActeLegislatif

type CleanRapporteur = {
  rapporteurRef: string[]
  typeRapporteur: RapporteursRapporteurClass["typeRapporteur"]
}

type CleanMission = {
  typeMission: MissionElement["typeMission"]
  typeBudget: MissionElement["typeBudget"]
  libelleCourt: MissionElement["libelleCourt"]
  libelleLong: MissionElement["libelleLong"]
  codeMission: MissionElement["codeMission"]
}

type CleanProjetLoiFinances = {
  uid: string
  dossierRef: string
  texteAssocie: string | null
  ordreCommission: number
  ordreDIQS: number
  organeRef: string
  rapporteurs: CleanRapporteur[]
  mission: string
  missionLibelleCourt: string
  missionType: string
  missionTypeBudget: string
  codeMission: string | null
  missions: CleanMission[]
}

type CleanActeLegislatif = {
  uid: string
  codeActe: ActeLegislatifUnion["codeActe"]
  libelleActeCourt: string
  libelleActeNomCanonique: string
  organeRef: ActeLegislatifUnion["organeRef"]
  typeActe: string
  dateActe: string | null
  subActesUID: string[]
}

type CleanDossierLegislatif = {
  uid: string
  titre: string
  type: string,
  titreChemin: string
  senatChemin: string,
  legislature: number,
  initiateur: string | null,
  initiateursActeursRef: ActeursInitiateurs[] | null,
  initiateursOrganesRef: string[] | null,
  libelleProcedure: string
  codeProcedure: string
  fusion: string | null,
  fusionDossierAbsorbant: string | null,
  fusionCause: string | null,
  indexationTheme: string | null,
  indexationNiveau: string | null,
  actesLegislatifsUID: string[] | null
}

const main = async (): Promise<void> => {
  const { dossiers, erreurs } = await chargerDossiers()

  const ProjetLoiFinances: CleanProjetLoiFinances[] = []

  const actesLegislatifs: CleanActeLegislatif[] = []

  const formatActesLegislatifs = (actes: ActeLegislatifUnion[]) => {
    actes.forEach((acte) => {
      const subActesUID: string[] = []

      if (typeof acte.actesLegislatifs === "object" && acte.actesLegislatifs !== null && acte.actesLegislatifs.acteLegislatif) {
        const subActes: ActeLegislatifUnion[] = Array.isArray(acte.actesLegislatifs.acteLegislatif)
          ? acte.actesLegislatifs.acteLegislatif
          : [acte.actesLegislatifs.acteLegislatif]

        subActesUID.push(...subActes.map((subActe) => subActe.uid))
        formatActesLegislatifs(subActes)
      }

      actesLegislatifs.push({
        uid: acte.uid,
        codeActe: acte.codeActe,
        libelleActeCourt: acte.libelleActe.libelleCourt ?? "",
        libelleActeNomCanonique: acte.libelleActe.nomCanonique ?? "",
        organeRef: acte.organeRef,
        typeActe: acte["@_xsi:type"],
        dateActe: acte.dateActe ? acte.dateActe.toISOString().slice(0, 10) : null,
        subActesUID,
      })
    })
  }

  const cleanDossiers = dossiers
    .map((d) => d.dossierParlementaire)
    .map((dossier) => {
      const acteursInitiateursRef: ActeursInitiateurs[] = []
      const organesInitiateursRef: string[] = []
      const actesLegislatifsUID: string[] = []

      if (typeof dossier.actesLegislatifs === "object" && dossier.actesLegislatifs !== null && dossier.actesLegislatifs.acteLegislatif) {
        const actes = Array.isArray(dossier.actesLegislatifs.acteLegislatif)
          ? dossier.actesLegislatifs.acteLegislatif
          : [dossier.actesLegislatifs.acteLegislatif]

        actesLegislatifsUID.push(...actes.map((acte) => acte.uid))
        formatActesLegislatifs(actes)
      }



      if (typeof dossier.initiateur === "object" && dossier.initiateur !== null) {
        if (Array.isArray(dossier.initiateur.acteurs?.acteur)) {
          acteursInitiateursRef.push(...dossier.initiateur.acteurs?.acteur)
        } else if (dossier.initiateur.acteurs?.acteur) {
          acteursInitiateursRef.push(dossier.initiateur.acteurs?.acteur)
        }
      }

      if (typeof dossier.initiateur === "object" && dossier.initiateur !== null) {
        if (Array.isArray(dossier.initiateur.organes?.organe)) {
          organesInitiateursRef.push(...dossier.initiateur.organes?.organe.map((organe) => organe.organeRef.uid))
        }
      }

      dossier.PLF?.EtudePLF.map((plf) => {
        const rapporteurs: CleanRapporteur[] = []
        const missions: CleanMission[] = []

        if (Array.isArray(plf.rapporteur)) {
          plf.rapporteur.map((rapporteur) => {
            rapporteurs.push({
              rapporteurRef: rapporteur.acteurRef,
              typeRapporteur: rapporteur.typeRapporteur
            })
          })
        } else if (typeof plf.rapporteur === "object" && plf.rapporteur !== null) {
          rapporteurs.push({
            rapporteurRef: plf.rapporteur.acteurRef,
            typeRapporteur: plf.rapporteur.typeRapporteur
          })
        }

        if (Array.isArray(plf.missionMinefi.missions?.mission)) {
          plf.missionMinefi.missions.mission.map((mission) => {
            missions.push({
              typeMission: mission.typeMission,
              typeBudget: mission.typeBudget,
              libelleCourt: mission.libelleCourt,
              libelleLong: mission.libelleLong,
              codeMission: mission.codeMission
            })
          })
        } else if (typeof plf.missionMinefi.missions?.mission === "object" && plf.missionMinefi.missions?.mission !== null) {
          missions.push({
            typeMission: plf.missionMinefi.missions.mission.typeMission,
            typeBudget: plf.missionMinefi.missions.mission.typeBudget,
            libelleCourt: plf.missionMinefi.missions.mission.libelleCourt,
            libelleLong: plf.missionMinefi.missions.mission.libelleLong,
            codeMission: plf.missionMinefi.missions.mission.codeMission
          })
        }

        ProjetLoiFinances.push({
          uid: plf.uid,
          dossierRef: dossier.uid,
          texteAssocie: plf.texteAssocie ?? null,
          ordreCommission: plf.ordreCommission,
          ordreDIQS: plf.ordreDIQS,
          organeRef: plf.organeRef,
          rapporteurs: rapporteurs,
          mission: plf.missionMinefi.libelleLong,
          missionLibelleCourt: plf.missionMinefi.libelleCourt,
          missionType: plf.missionMinefi.typeMission,
          missionTypeBudget: plf.missionMinefi.typeBudget,
          codeMission: plf.missionMinefi.codeMission ?? null,
          missions: missions
        })
      })

      return {
        uid: dossier.uid,
        titre: dossier.titreDossier.titre,
        type: dossier["@_xsi:type"] ?? "",
        titreChemin: dossier.titreDossier.titreChemin != null ? dossier.titreDossier.titreChemin.toString() : "",
        senatChemin: dossier.titreDossier.senatChemin ?? "",
        legislature: dossier.legislature,
        initiateur: typeof dossier.initiateur === "string" ? dossier.initiateur : null,
        initiateursActeursRef: acteursInitiateursRef.length > 0 ? acteursInitiateursRef : null,
        initiateursOrganesRef: organesInitiateursRef.length > 0 ? organesInitiateursRef : null,
        libelleProcedure: dossier.procedureParlementaire.libelle,
        codeProcedure: dossier.procedureParlementaire.code.toString(),
        fusion: typeof dossier.fusionDossier === "string" ? dossier.fusionDossier : null,
        fusionDossierAbsorbant: typeof dossier.fusionDossier === "object" && dossier.fusionDossier !== null ? dossier.fusionDossier.dossierAbsorbantRef : null,
        fusionCause: typeof dossier.fusionDossier === "object" && dossier.fusionDossier !== null ? dossier.fusionDossier.cause : null,
        indexationTheme: dossier.indexation?.themes.theme.libelleTheme ?? null,
        indexationNiveau: dossier.indexation?.themes["@_niveau"] ?? null,
        actesLegislatifsUID: actesLegislatifsUID.length > 0 ? actesLegislatifsUID : null,
      }
    })

  const { id, uid, ...colonnesAMettreAJour } = getTableColumns(dossiersLegislatifsSchema)
  const set = Object.fromEntries(
    Object.entries(colonnesAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  console.log(`Import de ${cleanDossiers.length} dossiers legislatifs en lots de ${TAILLE_LOT_DOSSIERS_LEGISLATIFS}...`)
  for (let i = 0; i < cleanDossiers.length; i += TAILLE_LOT_DOSSIERS_LEGISLATIFS) {
    const lot = cleanDossiers.slice(i, i + TAILLE_LOT_DOSSIERS_LEGISLATIFS)
    await pgClient
      .insert(dossiersLegislatifsSchema)
      .values(lot)
      .onConflictDoUpdate({ target: dossiersLegislatifsSchema.uid, set })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT_DOSSIERS_LEGISLATIFS + 1} importé (${lot.length} dossiers legislatifs)`)
  }

  const { id: idPlf, uid: uidPlf, ...colonnesPlfAMettreAJour } = getTableColumns(projetdeLoisDeFinancesSchema)
  const setPlf = Object.fromEntries(
    Object.entries(colonnesPlfAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  console.log(`Import de ${ProjetLoiFinances.length} projets de loi de finances en lots de ${TAILLE_LOT_PROJETS_LOI_FINANCES}...`)
  for (let i = 0; i < ProjetLoiFinances.length; i += TAILLE_LOT_PROJETS_LOI_FINANCES) {
    const lot = ProjetLoiFinances.slice(i, i + TAILLE_LOT_PROJETS_LOI_FINANCES)
    await pgClient
      .insert(projetdeLoisDeFinancesSchema)
      .values(lot)
      .onConflictDoUpdate({ target: projetdeLoisDeFinancesSchema.uid, set: setPlf })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT_PROJETS_LOI_FINANCES + 1} importé (${lot.length} projets de loi de finances)`)
  }

  const { id: idActe, uid: uidActe, ...colonnesActeAMettreAJour } = getTableColumns(actesLegislatifsSchema)
  const setActe = Object.fromEntries(
    Object.entries(colonnesActeAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  console.log(`Import de ${actesLegislatifs.length} actes legislatifs en lots de ${TAILLE_LOT_ACTES_LEGISLATIFS}...`)
  for (let i = 0; i < actesLegislatifs.length; i += TAILLE_LOT_ACTES_LEGISLATIFS) {
    const lot = actesLegislatifs.slice(i, i + TAILLE_LOT_ACTES_LEGISLATIFS)
    await pgClient
      .insert(actesLegislatifsSchema)
      .values(lot)
      .onConflictDoUpdate({ target: actesLegislatifsSchema.uid, set: setActe })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT_ACTES_LEGISLATIFS + 1} importé (${lot.length} actes legislatifs)`)
  }

  console.log(`${dossiers.length} dossiers validés`)
  console.log(`${erreurs.length} erreurs de validation`)

  if (erreurs.length > 0) {
    console.log("premières erreurs:")
    erreurs.slice(0, 5).forEach((erreur) => console.log(`  ${erreur.chemin}: ${erreur.message}`))
  }
}
main()