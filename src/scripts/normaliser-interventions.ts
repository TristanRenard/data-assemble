import type { Contenu } from "../types/17e/compteRendu"

export type Intervention = {
  idSyceron: string
  pointIdSyceron: string | undefined
  ordreAbsoluSeance: number | undefined
  idActeur: string | undefined
  idMandat: string | undefined
  idNominationOe: string | undefined
  idNominationOp: string | undefined
  idPreparation: string | undefined
  nomOrateur: string | undefined
  qualiteOrateur: string | undefined
  orateursSupplementaires: { nom: string; id: number; qualite: string }[] | undefined
  texte: string | undefined
  estDidascalie: boolean
  roleDebat: string | undefined
  article: string | undefined
  amendement: string | undefined
  sousAmendement: string | undefined
  bibard: string | undefined
  decision: string | undefined
  codeGrammaire: string | undefined
  codeStyle: string | undefined
  estInterExtraction: boolean
}

type Orateur = { nom: string; id: number; qualite: string }

const versTableau = <T>(valeur: T | T[] | undefined): T[] => {
  if (valeur === undefined) return []
  return Array.isArray(valeur) ? valeur : [valeur]
}

const extraireOrateurs = (orateurs: unknown): Orateur[] => {
  if (typeof orateurs !== "object" || orateurs === null || !("orateur" in orateurs)) return []
  return versTableau((orateurs as { orateur?: unknown }).orateur) as Orateur[]
}

const texteEtDidascalie = (texte: unknown): { texte: string | undefined; estDidascalie: boolean } => {
  if (typeof texte === "string") return { texte, estDidascalie: false }
  if (typeof texte !== "object" || texte === null) return { texte: undefined, estDidascalie: false }

  const { "#text": corps, italique } = texte as { "#text"?: unknown; italique?: unknown }

  if (italique !== undefined) {
    const italiqueTexte = typeof italique === "string"
      ? italique
      : typeof italique === "object" && italique !== null && "#text" in italique
        ? String((italique as { "#text"?: unknown })["#text"] ?? "")
        : undefined
    return { texte: italiqueTexte ?? (typeof corps === "string" ? corps : undefined), estDidascalie: true }
  }

  return { texte: typeof corps === "string" ? corps : undefined, estDidascalie: false }
}

const aplatirParagraphe = (
  paragraphe: unknown,
  pointIdSyceron: string | undefined,
  estInterExtraction: boolean
): Intervention | undefined => {
  if (typeof paragraphe !== "object" || paragraphe === null) return undefined

  const p = paragraphe as Record<string, unknown>
  const idSyceron = p["@_id_syceron"]
  if (idSyceron === undefined) return undefined

  const orateurs = extraireOrateurs(p.orateurs)
  const [premierOrateur, ...autresOrateurs] = orateurs
  const { texte, estDidascalie } = texteEtDidascalie(p.texte)

  return {
    idSyceron: String(idSyceron),
    pointIdSyceron,
    ordreAbsoluSeance: p["@_ordre_absolu_seance"] !== undefined ? Number(p["@_ordre_absolu_seance"]) : undefined,
    idActeur: p["@_id_acteur"] !== undefined ? String(p["@_id_acteur"]) : undefined,
    idMandat: p["@_id_mandat"] !== undefined ? String(p["@_id_mandat"]) : undefined,
    idNominationOe: p["@_id_nomination_oe"] !== undefined ? String(p["@_id_nomination_oe"]) : undefined,
    idNominationOp: p["@_id_nomination_op"] !== undefined ? String(p["@_id_nomination_op"]) : undefined,
    idPreparation: p["@_id_preparation"] !== undefined ? String(p["@_id_preparation"]) : undefined,
    nomOrateur: premierOrateur?.nom,
    qualiteOrateur: premierOrateur?.qualite || undefined,
    orateursSupplementaires: autresOrateurs.length > 0 ? autresOrateurs : undefined,
    texte,
    estDidascalie,
    roleDebat: p["@_roledebat"] !== undefined ? String(p["@_roledebat"]) : undefined,
    article: (p["@_art"] as string) || undefined,
    amendement: (p["@_adt"] as string) || undefined,
    sousAmendement: (p["@_ssadt"] as string) || undefined,
    bibard: (p["@_bibard"] as string) || undefined,
    decision: (p["@_decision"] as string) || undefined,
    codeGrammaire: p["@_code_grammaire"] !== undefined ? String(p["@_code_grammaire"]) : undefined,
    codeStyle: p["@_code_style"] !== undefined ? String(p["@_code_style"]) : undefined,
    estInterExtraction,
  }
}

const aplatirInterExtraction = (interExtraction: unknown, pointIdSyceron: string | undefined): Intervention[] => {
  if (typeof interExtraction !== "object" || interExtraction === null || !("paragraphe" in interExtraction)) return []
  const paragraphes = versTableau((interExtraction as { paragraphe?: unknown }).paragraphe)
  return paragraphes.flatMap((paragraphe) => {
    const resultat = aplatirParagraphe(paragraphe, pointIdSyceron, true)
    return resultat ? [resultat] : []
  })
}

const aplatirPoint = (point: unknown): Intervention[] =>
  versTableau(point).flatMap((section) => {
    if (typeof section !== "object" || section === null) return []
    const s = section as Record<string, unknown>
    const idSyceron = s["@_id_syceron"] !== undefined ? String(s["@_id_syceron"]) : undefined

    const propres = versTableau(s.paragraphe).flatMap((paragraphe) => {
      const resultat = aplatirParagraphe(paragraphe, idSyceron, false)
      return resultat ? [resultat] : []
    })

    return [
      ...propres,
      ...aplatirInterExtraction(s.interExtraction, idSyceron),
      ...aplatirPoint(s.point),
    ]
  })

export const normaliserInterventions = (contenu: Contenu): Intervention[] => [
  ...aplatirPoint(contenu.ouvertureSeance),
  ...aplatirPoint(contenu.point),
  ...(contenu.finSeance ? aplatirPoint(contenu.finSeance) : []),
]
