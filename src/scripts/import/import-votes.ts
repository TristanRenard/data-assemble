import { getTableColumns, sql } from "drizzle-orm"
import FastGlob from "fast-glob"
import { readFile } from "node:fs/promises"
import { exit } from "node:process"
import { client } from "../../db/db"
import { acteursScrutinsSchema, organeScrutinsSchema, scrutinsSchema } from "../../db/schema"
import { VoteSchema, type Vote } from "../../types/17e/vote"

const TAILLE_LOT = 500


const pgClient = await client


const DOSSIER_VOTES = "data-json/17e/votes"

type ResultatImport = {
  votes: Vote[]
  erreurs: { chemin: string; message: string }[]
}

const chargerVotes = async (): Promise<ResultatImport> => {
  const chemins = await FastGlob(`${DOSSIER_VOTES}/*.json`)
  const votes: Vote[] = []
  const erreurs: ResultatImport["erreurs"] = []

  for (const chemin of chemins) {
    const contenuBrut = await readFile(chemin, "utf-8")
    const json: unknown = JSON.parse(contenuBrut)

    const resultat = VoteSchema.safeParse(json)

    if (resultat.success) {
      votes.push(resultat.data)
    } else {
      erreurs.push({
        chemin,
        message: resultat.error.issues.map((issue: { path: PropertyKey[]; message: string }) => `${issue.path.join(".")}: ${issue.message}`).join(", "),
      })
    }
  }

  return { votes, erreurs }
}

type OrganeVote = {
  uid: string
  scrutinRef: string
  organeRef: string
  nombreMembresGroupe: number
  nonVotants: number
  abstentions: number
  pour: number
  contre: number
  positionMajoritaire: string
}

type ActeurVote = {
  uid: string
  scrutinRef: string
  acteurRef: string
  positionVote: "abstention" | "contre" | "pour"
  mandat?: string
  numPlace?: number | null
  parDelegation?: boolean
  organeRef: string
}


const main = async (): Promise<void> => {
  const { votes, erreurs } = await chargerVotes()
  let maxlength = 0

  let organesVotes: OrganeVote[] = []
  let acteursVotes: ActeurVote[] = []

  const cleanVotes = votes
    .map((vote) => (vote.scrutin))
    .map((scrutin) => {
      scrutin.ventilationVotes.organe[0].groupes.groupe.forEach((organe) => {
        organesVotes.push({
          uid: `${scrutin.uid}-${scrutin.seanceRef}-${scrutin.sessionRef}-${organe.organeRef}`,
          scrutinRef: scrutin.uid,
          organeRef: organe.organeRef,
          nombreMembresGroupe: organe.nombreMembresGroupe,
          nonVotants: organe.vote.decompteVoix.nonVotants,
          abstentions: organe.vote.decompteVoix.abstentions,
          pour: organe.vote.decompteVoix.pour,
          contre: organe.vote.decompteVoix.contre,
          positionMajoritaire: organe.vote.positionMajoritaire,
        })

        const { abstentions, contres, nonVotants, pours } = organe.vote.decompteNominatif

        if (typeof abstentions !== "string") {
          const abstentionnistes = Array.isArray(abstentions.votant) ? abstentions.votant : [abstentions.votant]

          abstentionnistes.forEach((votant) => {
            votant.acteurRef.forEach((acteurRef) => {
              acteursVotes.push({
                uid: `${scrutin.uid}-${scrutin.seanceRef}-${scrutin.sessionRef}-${organe.organeRef}-${acteurRef}`,
                scrutinRef: scrutin.uid,
                acteurRef,
                positionVote: "abstention",
                mandat: votant.mandatRef,
                numPlace: votant.numPlace,
                parDelegation: votant.parDelegation,
                organeRef: organe.organeRef,
              })
            })
          })
        }

        if (typeof contres !== "string") {
          const contreVotants = Array.isArray(contres.votant) ? contres.votant : [contres.votant]

          contreVotants.forEach((votant) => {
            votant.acteurRef.forEach((acteurRef) => {
              acteursVotes.push({
                uid: `${scrutin.uid}-${scrutin.seanceRef}-${scrutin.sessionRef}-${organe.organeRef}-${acteurRef}`,
                scrutinRef: scrutin.uid,
                acteurRef,
                positionVote: "contre",
                mandat: votant.mandatRef,
                numPlace: votant.numPlace,
                parDelegation: votant.parDelegation,
                organeRef: organe.organeRef,
              })
            })
          })
        }

        if (typeof pours !== "string") {
          const pourVotants = Array.isArray(pours.votant) ? pours.votant : [pours.votant]

          pourVotants.forEach((votant) => {
            votant.acteurRef.forEach((acteurRef) => {
              acteursVotes.push({
                uid: `${scrutin.uid}-${scrutin.seanceRef}-${scrutin.sessionRef}-${organe.organeRef}-${acteurRef}`,
                scrutinRef: scrutin.uid,
                acteurRef,
                positionVote: "pour",
                mandat: votant.mandatRef,
                numPlace: votant.numPlace,
                parDelegation: votant.parDelegation,
                organeRef: organe.organeRef,
              })
            })
          })
        }

        if (typeof nonVotants !== "string") {
          const nonVotantsList = Array.isArray(nonVotants.votant) ? nonVotants.votant : [nonVotants.votant]

          nonVotantsList.forEach((votant) => {
            votant.acteurRef.forEach((acteurRef) => {
              acteursVotes.push({
                uid: `${scrutin.uid}-${scrutin.seanceRef}-${scrutin.sessionRef}-${organe.organeRef}-${acteurRef}`,
                scrutinRef: scrutin.uid,
                acteurRef,
                positionVote: "abstention",
                mandat: votant.mandatRef,
                numPlace: votant.numPlace,
                parDelegation: votant.parDelegation,
                organeRef: organe.organeRef,
              })
            })
          })

        }
      })


      return ({
        uid: scrutin.uid,
        titre: scrutin.titre,
        typeVote: scrutin.typeVote.codeTypeVote,
        organeRef: scrutin.organeRef,
        sessionRef: scrutin.sessionRef,
        seanceRef: scrutin.seanceRef,
        demandeur: scrutin.demandeur.texte,
        demandeurRef: scrutin.demandeur.referenceLegislative,
        legislature: scrutin.legislature,
        lieuVote: scrutin.lieuVote,
        modePublicationDesVotes: scrutin.modePublicationDesVotes,
        objetLibelle: scrutin.objet.libelle,
        dossierLegislatif: scrutin.objet.dossierLegislatif?.libelle,
        dossierLegislatifRef: scrutin.objet.dossierLegislatif?.dossierRef,
        referenceLegislative: scrutin.objet.referenceLegislative,
        organeVotant: scrutin.ventilationVotes.organe[0].organeRef,
        nombresVotants: scrutin.syntheseVote.nombreVotants,
        nbrSuffragesRequis: scrutin.syntheseVote.nbrSuffragesRequis,
        suffragesExprimes: scrutin.syntheseVote.suffragesExprimes,
        annonce: scrutin.syntheseVote.annonce,
        nonVotants: scrutin.syntheseVote.decompte.nonVotants,
        nonVotantsVolontaires: scrutin.syntheseVote.decompte.nonVotantsVolontaires,
        abstentions: scrutin.syntheseVote.decompte.abstentions,
        pour: scrutin.syntheseVote.decompte.pour,
        contre: scrutin.syntheseVote.decompte.contre,
        sort: scrutin.sort.code,
        sortLibelle: scrutin.sort.libelle,
        numero: scrutin.numero,
        miseAuPoint: scrutin.miseAuPoint ? JSON.stringify(scrutin.miseAuPoint) : null,
      })
    })

  const cleanVotesDedupliques = [...new Map(cleanVotes.map((vote) => [vote.uid, vote])).values()]
  organesVotes = [...new Map(organesVotes.map((organeVote) => [organeVote.uid, organeVote])).values()]
  acteursVotes = [...new Map(acteursVotes.map((acteurVote) => [acteurVote.uid, acteurVote])).values()]

  const { id: scrutinsId, uid: scrutinsUid, ...colonnesScrutins } = getTableColumns(scrutinsSchema)
  const setScrutins = Object.fromEntries(
    Object.entries(colonnesScrutins).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  console.log(`Import de ${cleanVotesDedupliques.length} scrutins en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < cleanVotesDedupliques.length; i += TAILLE_LOT) {
    const lot = cleanVotesDedupliques.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(scrutinsSchema)
      .values(lot)
      .onConflictDoUpdate({ target: scrutinsSchema.uid, set: setScrutins })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} scrutins)`)
  }

  const { id: organeScrutinsId, uid: organeScrutinsUid, ...colonnesOrganeScrutins } = getTableColumns(organeScrutinsSchema)
  const setOrganeScrutins = Object.fromEntries(
    Object.entries(colonnesOrganeScrutins).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  console.log(`Import de ${organesVotes.length} organe_scrutins en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < organesVotes.length; i += TAILLE_LOT) {
    const lot = organesVotes.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(organeScrutinsSchema)
      .values(lot)
      .onConflictDoUpdate({ target: organeScrutinsSchema.uid, set: setOrganeScrutins })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} organe_scrutins)`)
  }

  const { id: acteursScrutinsId, uid: acteursScrutinsUid, ...colonnesActeursScrutins } = getTableColumns(acteursScrutinsSchema)
  const setActeursScrutins = Object.fromEntries(
    Object.entries(colonnesActeursScrutins).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  const TAILLE_LOT_ACTEURS_SCRUTINS = TAILLE_LOT * 10
  console.log(`Import de ${acteursVotes.length} acteurs_scrutins en lots de ${TAILLE_LOT_ACTEURS_SCRUTINS}...`)
  for (let i = 0; i < acteursVotes.length; i += TAILLE_LOT_ACTEURS_SCRUTINS) {
    const lot = acteursVotes.slice(i, i + TAILLE_LOT_ACTEURS_SCRUTINS)
    await pgClient
      .insert(acteursScrutinsSchema)
      .values(lot)
      .onConflictDoUpdate({ target: acteursScrutinsSchema.uid, set: setActeursScrutins })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT_ACTEURS_SCRUTINS + 1} importé (${lot.length} acteurs_scrutins)`)
  }

  console.log(`longueur maximale d'un organe: ${maxlength}`)
  console.log(`${votes.length} organes validés`)
  console.log(`${erreurs.length} erreurs de validation`)

  if (erreurs.length > 0) {
    console.log("premières erreurs:")
    erreurs.slice(0, 5).forEach((erreur) => console.log(`  ${erreur.chemin}: ${erreur.message}`))
  }
}
await main()

exit()