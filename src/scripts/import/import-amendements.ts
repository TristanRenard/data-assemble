import { getTableColumns, sql } from "drizzle-orm"
import FastGlob from "fast-glob"
import { readFile } from "node:fs/promises"
import { relative, sep } from "node:path"
import { client } from "../../db/db"
import { amendementsSchema, ligneCreditSchema, programmeSchema } from "../../db/schema"
import { AmendementSchema, type Amendement } from "../../types/17e/amendement"


const pgClient = await client


const DOSSIER_DEPORTS = "data-json/17e/amendements/"

const TAILLE_LOT_AMENDEMENTS = 500
const TAILLE_LOT_PROGRAMMES = 500
const TAILLE_LOT_LIGNES_CREDITS = 500

type ImportedAmendement = Amendement & {
  dossierLegislatif: string
}

type ResultatImport = {
  amendements: ImportedAmendement[]
  erreurs: { chemin: string; message: string }[]
}

const chargerAmendements = async (): Promise<ResultatImport> => {
  const chemins = await FastGlob(`${DOSSIER_DEPORTS}/*/*/*.json`)
  const amendements: ImportedAmendement[] = []
  const erreurs: ResultatImport["erreurs"] = []

  for (const chemin of chemins) {
    const contenuBrut = await readFile(chemin, "utf-8")
    const json: unknown = JSON.parse(contenuBrut)

    const resultat = AmendementSchema.safeParse(json)

    if (resultat.success) {
      const dossierLegislatif = relative(DOSSIER_DEPORTS, chemin).split(sep)[0]
      amendements.push({ ...resultat.data, dossierLegislatif })
    } else {
      erreurs.push({
        chemin,
        message: resultat.error.issues.map((issue: { path: PropertyKey[]; message: string }) => `${issue.path.join(".")}: ${issue.message}`).join(", "),
      })
    }
  }

  return { amendements, erreurs }
}


type CleanLigneCredit = typeof ligneCreditSchema.$inferInsert
type CleanProgramme = typeof programmeSchema.$inferInsert

const main = async (): Promise<void> => {
  const { amendements, erreurs } = await chargerAmendements()

  const cleanLigneCredit: CleanLigneCredit[] = []
  const cleanProgrammes: CleanProgramme[] = []

  const cleanAmendements = amendements
    .map(a => ({ ...a.amendement, dossierLegislatif: a.dossierLegislatif }))
    .map((amendement) => {
      const contenuAuteurDispositifAmdtCreditPLFProgrammes = amendement.corps?.contenuAuteur?.dispositifAmdtCreditPLF?.listeProgrammes?.programme
        .map((programme) => {
          const lignesCreditIds:number[]= []
          if (programme.lignesCredits) {
            const lignesCredit = Array.isArray(programme.lignesCredits.ligneCredit)
              ? programme.lignesCredits.ligneCredit
              : [programme.lignesCredits.ligneCredit]

            lignesCredit.forEach((ligneCredit) => {
              lignesCreditIds.push(parseInt(ligneCredit.id))
              cleanLigneCredit.push({
                ligneCreditRef: ligneCredit.id,
                libelle: ligneCredit.libelle,
                autorisationEngagement: ligneCredit.autorisationEngagement,
                creditPaiement: ligneCredit.creditPaiement,
                action: ligneCredit.action,
              })
            })
          }
          cleanProgrammes.push({
            libelle: programme.libelle,
            programmeRef: programme.programmeRef,
            autorisationEngagement: programme.autorisationEngagement,
            creditPaiement: programme.creditPaiement,
            action: programme.action,
            lignesCredits: lignesCreditIds ? lignesCreditIds : null,
          })

          return programme.programmeRef
        })

      const contenuAuteurDispositifAmdtCreditPLFRProgrammes = amendement.corps?.contenuAuteur?.dispositifAmdtCreditPLFR?.listeProgrammes?.programme
        .map((programme) => {
          if (programme.lignesCredits) {
            cleanLigneCredit.push({
              ligneCreditRef: programme.lignesCredits.ligneCredit.id,
              libelle: programme.lignesCredits.ligneCredit.libelle,
              action: programme.lignesCredits.ligneCredit.action,
              creditPaiementAnnule: programme.lignesCredits.ligneCredit.creditPaiementAnnule,
              creditPaiementSupplementaire: programme.lignesCredits.ligneCredit.creditPaiementSupplementaire,
              autorisationEngagementAnnule: programme.lignesCredits.ligneCredit.autorisationEngagementAnnule,
              autorisationEngagementSupplementaire: programme.lignesCredits.ligneCredit.autorisationEngagementSupplementaire,
            })
          }
          cleanProgrammes.push({
            libelle: programme.libelle,
            programmeRef: programme.programmeRef,
            action: programme.action,
            lignesCredits: programme.lignesCredits?.ligneCredit.id ? [parseInt(programme.lignesCredits?.ligneCredit.id)]: null,
            autorisationEngagementAnnule: programme.autorisationEngagementAnnule,
            autorisationEngagementSupplementaire: programme.autorisationEngagementSupplementaire,
            creditPaiementAnnule: programme.creditPaiementAnnule,
            creditPaiementSupplementaire: programme.creditPaiementSupplementaire
          })

          return programme.programmeRef
        })

      const reprsentations = amendement.representations?.representation.map((representation) => ({
        nom: representation.nom,
        type: representation.typeMime.type,
        subType: representation.typeMime.subType,
        contenu: representation.contenu.documentURI,
        statutRepresentationVerbatim: representation.statutRepresentation.verbatim,
        statutRepresentationCanonique: representation.statutRepresentation.canonique,
        statutRepresentationOfficielle: representation.statutRepresentation.officielle,
        statutRepresentationTranscription: representation.statutRepresentation.transcription,
        statutRepresentationEnregistrement: representation.statutRepresentation.enregistrement,
        repSource: representation.repSource,
        offset: representation.offset,
        dateDispoRepresentation: representation.dateDispoRepresentation,
      })) ?? null

      return ({
        uid: amendement.uid,
        triAmendement: amendement.triAmendement,
        texteLegislatifRef: amendement.texteLegislatifRef,
        seanceDiscussionRef: amendement.seanceDiscussionRef,
        accordGouvernementDepotHorsDelai: amendement.accordGouvernementDepotHorsDelai,
        amendementParentRef: amendement.amendementParentRef,
        article99: amendement.article99 === "true" ? true : false,
        cardinaliteAmdtMultiples: amendement.cardinaliteAmdtMultiples,
        chronotag: amendement.chronotag,
        dossierLegislatif: amendement.dossierLegislatif,
        dateDepot: amendement.cycleDeVie.dateDepot ? amendement.cycleDeVie.dateDepot.slice(0, 10) : null,
        datePublication: amendement.cycleDeVie.datePublication ? amendement.cycleDeVie.datePublication.slice(0, 10) : null,
        dateSort: amendement.cycleDeVie.dateSort ? amendement.cycleDeVie.dateSort.toISOString().slice(0, 10) : null,
        soumisArticle40: amendement.cycleDeVie.soumisArticle40 === "true" ? true : false,
        sort: amendement.cycleDeVie.sort,
        etatCode: amendement.cycleDeVie.etatDesTraitements.etat.code,
        etat: amendement.cycleDeVie.etatDesTraitements.etat.libelle,
        sousEtatCode: amendement.cycleDeVie.etatDesTraitements.sousEtat?.code,
        sousEtat: amendement.cycleDeVie.etatDesTraitements.sousEtat?.libelle,
        idDiscussionCommune: amendement.discussionCommune?.idDiscussion,
        positionDiscussionCommune: amendement.discussionCommune?.typePosition,
        idDiscussionIdentique: amendement.discussionIdentique?.idDiscussion,
        positionDiscussionIdentique: amendement.discussionIdentique?.typePosition,
        examenRef: amendement.examenRef,
        identificationNumeroLong: amendement.identification.numeroLong,
        identificationNumeroOrdreDepot: amendement.identification.numeroOrdreDepot,
        identificationNumeroRect: amendement.identification.numeroRect,
        identificationPrefixeOrganeExament: amendement.identification.prefixeOrganeExamen,
        legislature: Number(amendement.legislature),
        loiReferenceCode: amendement.loiReference?.codeLoi,
        loiReferenceDivisionCode: amendement.loiReference?.divisionCodeLoi,
        cartoucheInformatif: amendement.corps?.cartoucheInformatif,
        contenuAuteurAnnexeExposeSommaire: amendement.corps?.contenuAuteur?.annexeExposeSommaire,
        contenuAuteurAvantAppel: amendement.corps?.contenuAuteur?.avantAppel,
        contenuAuteurDispositif: amendement.corps?.contenuAuteur?.dispositif,
        contenuAuteurExposeSommaire: amendement.corps?.contenuAuteur?.exposeSommaire,
        contenuAuteurDispositifAmdtCreditPLFCpEgalAe: amendement.corps?.contenuAuteur?.dispositifAmdtCreditPLF?.cpEgalAe === "true" ? true : false,
        contenuAuteurDispositifAmdtCreditPLFSoldeCP: amendement.corps?.contenuAuteur?.dispositifAmdtCreditPLF?.soldeCP,
        contenuAuteurDispositifAmdtCreditPLFSoldeAE: amendement.corps?.contenuAuteur?.dispositifAmdtCreditPLF?.soldeAE,
        contenuAuteurDispositifAmdtCreditPLFProgrammes: contenuAuteurDispositifAmdtCreditPLFProgrammes,
        contenuAuteurDispositifAmdtCreditPLFRCpEgalAe: amendement.corps?.contenuAuteur?.dispositifAmdtCreditPLFR?.cpEgalAe === "true" ? true : false,
        contenuAuteurDispositifAmdtCreditPLFRTotalAE: amendement.corps?.contenuAuteur?.dispositifAmdtCreditPLFR?.totalAE,
        contenuAuteurDispositifAmdtCreditPLFRTotalCP: amendement.corps?.contenuAuteur?.dispositifAmdtCreditPLFR?.totalCP,
        contenuAuteurDispositifAmdtCreditPLFRProgrammes: contenuAuteurDispositifAmdtCreditPLFRProgrammes,
        pointeurFragmentTexteAmendementStandardAlineaDesignation: amendement.pointeurFragmentTexte.amendementStandard?.alinea?.alineaDesignation,
        pointeurFragmentTexteAmendementStandardAlineaAvantAApres: amendement.pointeurFragmentTexte.amendementStandard?.alinea?.avant_A_Apres,
        pointeurFragmentTexteAmendementStandardAlineaNumero: amendement.pointeurFragmentTexte.amendementStandard?.alinea?.numero,
        pointeurFragmentTexteMissionViseeCodeEtat: amendement.pointeurFragmentTexte.missionVisee?.codeEtat,
        pointeurFragmentTexteMissionViseeCodeMissionMinefi: amendement.pointeurFragmentTexte.missionVisee?.codeMissionMinefi,
        pointeurFragmentTexteMissionViseeLibelleMission: amendement.pointeurFragmentTexte.missionVisee?.libelleMission,
        pointeurFragmentTexteMissionViseeMissionRef: amendement.pointeurFragmentTexte.missionVisee?.missionRef,
        pointeurFragmentTextePartieAmendableRef: amendement.pointeurFragmentTexte.partieAmendableRef,
        pointeurFragmentTexteDivision: amendement.pointeurFragmentTexte.division,
        reprsentations: reprsentations,
      })
    })

  const { id, uid, ...colonnesAMettreAJour } = getTableColumns(amendementsSchema)
  const set = Object.fromEntries(
    Object.entries(colonnesAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  console.log(`Import de ${cleanAmendements.length} amendements en lots de ${TAILLE_LOT_AMENDEMENTS}...`)
  for (let i = 0; i < cleanAmendements.length; i += TAILLE_LOT_AMENDEMENTS) {
    const lot = cleanAmendements.slice(i, i + TAILLE_LOT_AMENDEMENTS)
    // await pgClient
    //   .insert(amendementsSchema)
    //   .values(lot)
    //   .onConflictDoUpdate({ target: amendementsSchema.uid, set })
    //   .execute()

    console.log(`Lot ${i / TAILLE_LOT_AMENDEMENTS + 1} importé (${lot.length} amendements)`)
  }

  console.log(`Import de ${cleanProgrammes.length} programmes en lots de ${TAILLE_LOT_PROGRAMMES}...`)
  for (let i = 0; i < cleanProgrammes.length; i += TAILLE_LOT_PROGRAMMES) {
    const lot = cleanProgrammes.slice(i, i + TAILLE_LOT_PROGRAMMES)
    await pgClient
      .insert(programmeSchema)
      .values(lot)
      .execute()

    console.log(`Lot ${i / TAILLE_LOT_PROGRAMMES + 1} importé (${lot.length} programmes)`)
  }

  console.log(`Import de ${cleanLigneCredit.length} lignes de crédits en lots de ${TAILLE_LOT_LIGNES_CREDITS}...`)
  for (let i = 0; i < cleanLigneCredit.length; i += TAILLE_LOT_LIGNES_CREDITS) {
    const lot = cleanLigneCredit.slice(i, i + TAILLE_LOT_LIGNES_CREDITS)
    await pgClient
      .insert(ligneCreditSchema)
      .values(lot)
      .execute()

    console.log(`Lot ${i / TAILLE_LOT_LIGNES_CREDITS + 1} importé (${lot.length} lignes de crédits)`)
  }

  console.log(`${amendements.length} amendements validés`)
  console.log(`${erreurs.length} erreurs de validation`)

  if (erreurs.length > 0) {
    console.log("premières erreurs:")
    erreurs.slice(0, 5).forEach((erreur) => console.log(`  ${erreur.chemin}: ${erreur.message}`))
  }
}
main()