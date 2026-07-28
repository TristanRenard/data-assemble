import { getTableColumns, sql } from "drizzle-orm"
import FastGlob from "fast-glob"
import { readFile } from "node:fs/promises"
import { client } from "../../db/db"
import { documentsSchema } from "../../db/schema"
import { DossierDocumentSchema, type DossierDocument } from "../../types/17e/dossierDocument"


const pgClient = await client


const DOSSIER_DEPORTS = "data-json/17e/dossiers parlementaires/document/"

const formaterDate = (date: Date | null | undefined): string | null => date ? date.toISOString().slice(0, 10) : null

type ResultatImport = {
  documents: DossierDocument[]
  erreurs: { chemin: string; message: string }[]
}

const chargerDeports = async (): Promise<ResultatImport> => {
  const chemins = await FastGlob(`${DOSSIER_DEPORTS}/*.json`)
  const documents: DossierDocument[] = []
  const erreurs: ResultatImport["erreurs"] = []

  for (const chemin of chemins) {
    const contenuBrut = await readFile(chemin, "utf-8")
    const json: unknown = JSON.parse(contenuBrut)

    const resultat = DossierDocumentSchema.safeParse(json)

    if (resultat.success) {
      documents.push(resultat.data)
    } else {
      erreurs.push({
        chemin,
        message: resultat.error.issues.map((issue: { path: PropertyKey[]; message: string }) => `${issue.path.join(".")}: ${issue.message}`).join(", "),
      })
    }
  }

  return { documents, erreurs }
}

type Auteurs = {
  acteurRef?: string[]
  qualite?: string
  organeRef?: string
}

type DocumentInput = DossierDocument["document"]

type Classification = {
  famille?: { classe: { code?: string; libelle?: string }; depot: { code?: string; libelle?: string }; espece?: { code?: string; libelle?: string } } | null
  sousType?: { code?: string; libelle?: string; libelleEdition?: string } | null
  statutAdoption?: string | null
  type?: { code?: string; libelle?: string } | null
}

type DivisionRecursive = {
  uid: string
  legislature?: number | null
  cycleDeVie?: { chrono: { dateCreation?: Date | null; dateDepot?: Date | null; datePublication?: Date | null; datePublicationWeb?: Date | null } }
  denominationStructurelle?: string
  titres?: { titrePrincipal?: string; titrePrincipalCourt?: string }
  divisions?: string | { division: DivisionRecursive | DivisionRecursive[] } | null
  dossierRef?: string
  redacteur?: null
  classification?: Classification | null
  auteurs?: DocumentInput["auteurs"]
  organesReferents?: DocumentInput["organesReferents"]
  correction?: DocumentInput["correction"]
  notice?: DocumentInput["notice"]
  indexation?: DocumentInput["indexation"]
  imprimerie?: DocumentInput["imprimerie"]
  coSignataires?: DocumentInput["coSignataires"]
  depotAmendements?: DocumentInput["depotAmendements"]
  metadatas?: DocumentInput["metadatas"]
  "@_xsi:type"?: string
  rapportPublie?: boolean
}

const nettoyerDocument = (document: DivisionRecursive) => {
  // organes ref
  const organesReferents = []
  if (typeof document.organesReferents === "object" && document.organesReferents !== null) {
    if (Array.isArray(document.organesReferents.organeRef)) {
      organesReferents.push(...document.organesReferents.organeRef)
    } else {
      organesReferents.push(document.organesReferents.organeRef)
    }
  } else if (document.organesReferents) {
    organesReferents.push(document.organesReferents)
  }


  // auteurs
  const auteurs: Auteurs[] = []
  if (document.auteurs) {
    const listeAuteurs = Array.isArray(document.auteurs.auteur)
      ? document.auteurs.auteur
      : [document.auteurs.auteur]

    listeAuteurs.forEach((auteur) => {
      if (auteur.acteur) {
        auteurs.push({
          acteurRef: auteur.acteur.acteurRef,
          qualite: auteur.acteur.qualite
        })
      }
      if (auteur.organe) {
        auteur.organe.forEach((organe) => {
          auteurs.push({
            organeRef: organe.organeRef
          })
        })
      }
    })
  }

  // coSignataires
  const coSignataires = []
  if (typeof document.coSignataires === "object" && document.coSignataires !== null) {
    if (Array.isArray(document.coSignataires.coSignataire)) {
      coSignataires.push(...document.coSignataires.coSignataire.map((coSignataire) => ({
        dateCoSignature: coSignataire.dateCosignature,
        dateRetraitCoSignature: coSignataire.dateRetraitCosignature,
        edite: coSignataire.edite,
        acteurs: coSignataire.acteur?.acteurRef,
        organes: coSignataire.organe
      })))
    } else {
      coSignataires.push({
        dateCoSignature: document.coSignataires.coSignataire.dateCosignature,
        dateRetraitCoSignature: document.coSignataires.coSignataire.dateRetraitCosignature,
        edite: document.coSignataires.coSignataire.edite,
        acteurs: document.coSignataires.coSignataire.acteur?.acteurRef,
        organes: document.coSignataires.coSignataire.organe
      })
    }
  }

  const divisionsUID = collecterDivisions(document.divisions)

  return ({
    uid: document.uid,
    type: document["@_xsi:type"],
    titrePrincipal: document.titres?.titrePrincipal,
    titrePrincipalCourt: document.titres?.titrePrincipalCourt,
    legislature: document.legislature,
    corrige: document.correction ? true : false,
    niveauCorrection: document.correction?.niveauCorrection,
    typeCorrection: document.correction?.typeCorrection,
    dateCreation: formaterDate(document.cycleDeVie?.chrono.dateCreation),
    datePublication: formaterDate(document.cycleDeVie?.chrono.datePublication),
    dateDepot: formaterDate(document.cycleDeVie?.chrono.dateDepot),
    datePublicationWeb: formaterDate(document.cycleDeVie?.chrono.datePublicationWeb),
    denominationStructurelle: document.denominationStructurelle,
    redacteur: document.redacteur,
    rapportPublie: document.rapportPublie,
    provenance: (document as DocumentInput).provenance,
    organeReferents: organesReferents,
    noticeAdoptionConforme: document.notice?.adoptionConforme,
    noticeFormule: document.notice?.formule,
    noticeNumero: document.notice?.numNotice,
    dateSupression: document.metadatas?.dateSuppression,
    themeIndexation: document.indexation?.themes.theme.libelleTheme,
    ISSN: document.imprimerie?.ISSN,
    ISBN: document.imprimerie?.ISBN,
    DIANE: document.imprimerie?.DIAN?.toString(),
    nbPages: document.imprimerie?.nbPage,
    prix: document.imprimerie?.prix != null ? document.imprimerie.prix.toString() : null,
    dossierRef: document.dossierRef,
    classificationFamilleClasseCode: document.classification?.famille?.classe.code,
    classificationFamilleClasseLibelle: document.classification?.famille?.classe.libelle,
    classificationFamilleDepotCode: document.classification?.famille?.depot.code,
    classificationFamilleDepotLibelle: document.classification?.famille?.depot.libelle,
    classificationFamilleEspeceCode: document.classification?.famille?.espece?.code,
    classificationFamilleEspeceLibelle: document.classification?.famille?.espece?.libelle,
    classificationSousTypeCode: document.classification?.sousType?.code,
    classificationSousTypeLibelle: document.classification?.sousType?.libelle,
    classificationSousTypeLibelleEdition: document.classification?.sousType?.libelleEdition,
    classificationStatutAdoption: document.classification?.statutAdoption,
    classificationTypeCode: document.classification?.type?.code,
    classificationTypeLibelle: document.classification?.type?.libelle,
    auteurs: auteurs,
    coSignataires: coSignataires,
    coSignatairesString: typeof document.coSignataires === "string" ? document.coSignataires : null,
    depotAmendementsSeanceAmendable: document.depotAmendements?.amendementsSeance.amendable,
    depotAmendementsSeanceDateLimiteDepot: document.depotAmendements?.amendementsSeance.dateLimiteDepot,
    amendementsCommissionComission: [document.depotAmendements?.amendementsCommission?.commission].flat(),
    divisionsUID: divisionsUID.length > 0 ? divisionsUID : null,
  })
}

type DocumentClean = ReturnType<typeof nettoyerDocument>

const documentsDivisions: DocumentClean[] = []

const collecterDivisions = (divisions: DivisionRecursive["divisions"]): string[] => {
  if (typeof divisions !== "object" || divisions === null || divisions === undefined) {
    return []
  }

  const listeDivisions = Array.isArray(divisions.division) ? divisions.division : [divisions.division]

  listeDivisions.forEach((division) => {
    documentsDivisions.push(nettoyerDocument(division))
  })

  return listeDivisions.map((division) => division.uid)
}

const main = async (): Promise<void> => {
  const { documents, erreurs } = await chargerDeports()

  const cleanDocuments = documents
    .map(d => d.document)
    .map((document) => nettoyerDocument(document))

  const toutesLesLignesParUid = new Map(
    [...cleanDocuments, ...documentsDivisions].map((ligne) => [ligne.uid, ligne])
  )
  const toutesLesLignes = [...toutesLesLignesParUid.values()]

  const { id, uid, ...colonnesAMettreAJour } = getTableColumns(documentsSchema)
  const set = Object.fromEntries(
    Object.entries(colonnesAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  const TAILLE_LOT = 500
  console.log(`Import de ${toutesLesLignes.length} documents (dont ${documentsDivisions.length} divisions) en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < toutesLesLignes.length; i += TAILLE_LOT) {
    const lot = toutesLesLignes.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(documentsSchema)
      .values(lot)
      .onConflictDoUpdate({ target: documentsSchema.uid, set })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} documents)`)
  }

  console.log(`${toutesLesLignes.length} documents validés`)
  console.log(`${erreurs.length} erreurs de validation`)

  if (erreurs.length > 0) {
    console.log("premières erreurs:")
    erreurs.slice(0, 5).forEach((erreur) => console.log(`  ${erreur.chemin}: ${erreur.message}`))
  }
}
main()

