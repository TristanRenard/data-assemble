import type { Sommaire } from "../types/17e/compteRendu"

export type SectionSommaire = {
  idSyceron: string
  parentIdSyceron: string | undefined
  niveau: 1 | 2 | 3
  ordre: number
  intitule: string
  intituleNote: string | undefined
  amendements: { numero: string; idSyceron: string }[]
  orateurs: { nom: string; idSyceron: string }[]
}

const versTableau = <T>(valeur: T | T[] | undefined): T[] => {
  if (valeur === undefined) return []
  return Array.isArray(valeur) ? valeur : [valeur]
}

const texteDeIntitule = (intitule: unknown): string => {
  if (typeof intitule === "string") return intitule
  if (typeof intitule === "object" && intitule !== null && "#text" in intitule) {
    const texte = (intitule as { "#text"?: unknown })["#text"]
    return typeof texte === "string" ? texte : ""
  }
  return ""
}

const noteDeIntitule = (intitule: unknown): string | undefined => {
  if (typeof intitule !== "object" || intitule === null || !("italique" in intitule)) return undefined
  const italique = (intitule as { italique?: unknown }).italique

  const premierTexte = (valeur: unknown): string | undefined => {
    if (typeof valeur === "string") return valeur
    if (typeof valeur === "object" && valeur !== null && "#text" in valeur) {
      const texte = (valeur as { "#text"?: unknown })["#text"]
      return typeof texte === "string" ? texte : undefined
    }
    return undefined
  }

  if (Array.isArray(italique)) return italique.map(premierTexte).filter((v): v is string => !!v).join(", ")
  return premierTexte(italique)
}

const extraireAmendements = (para: unknown[]): SectionSommaire["amendements"] => {
  const amendements: SectionSommaire["amendements"] = []

  for (const item of para) {
    if (typeof item !== "object" || item === null || !("lienAdt" in item)) continue
    const lienAdt = versTableau((item as { lienAdt?: unknown }).lienAdt)

    for (const lien of lienAdt) {
      if (typeof lien !== "object" || lien === null) continue
      const { "#text": numero, "@_id_syceron": idSyceron } = lien as { "#text"?: unknown; "@_id_syceron"?: unknown }
      if (idSyceron === undefined) continue
      amendements.push({ numero: String(numero ?? ""), idSyceron: String(idSyceron) })
    }
  }

  return amendements
}

const extraireOrateurs = (para: unknown[]): SectionSommaire["orateurs"] => {
  const orateurs: SectionSommaire["orateurs"] = []

  for (const item of para) {
    if (typeof item !== "object" || item === null) continue
    const { "#text": texte, "@_id_syceron": idSyceron, lienAdt } = item as {
      "#text"?: unknown
      "@_id_syceron"?: unknown
      lienAdt?: unknown
    }
    if (lienAdt !== undefined || typeof texte !== "string" || idSyceron === undefined) continue
    orateurs.push({ nom: texte, idSyceron: String(idSyceron) })
  }

  return orateurs
}

const aplatirTitreStruct = (
  titreStruct: unknown,
  parentIdSyceron: string | undefined,
  niveau: 1 | 2 | 3,
  ordre: number,
  para: unknown
): SectionSommaire | undefined => {
  if (typeof titreStruct !== "object" || titreStruct === null) return undefined
  const { intitule, "@_id_syceron": idSyceron } = titreStruct as { intitule?: unknown; "@_id_syceron"?: unknown }
  if (idSyceron === undefined) return undefined

  const paraTableau = versTableau(para)

  return {
    idSyceron: String(idSyceron),
    parentIdSyceron,
    niveau,
    ordre,
    intitule: texteDeIntitule(intitule),
    intituleNote: noteDeIntitule(intitule),
    amendements: extraireAmendements(paraTableau),
    orateurs: extraireOrateurs(paraTableau),
  }
}

const aplatirSommaire3 = (
  sommaire3: unknown,
  parentIdSyceron: string
): SectionSommaire[] =>
  versTableau(sommaire3).flatMap((section, index) => {
    if (typeof section !== "object" || section === null) return []
    const { titreStruct, para } = section as { titreStruct?: unknown; para?: unknown }
    const resultat = aplatirTitreStruct(titreStruct, parentIdSyceron, 3, index, para)
    return resultat ? [resultat] : []
  })

const aplatirSommaire2 = (
  sommaire2: unknown,
  parentIdSyceron: string
): SectionSommaire[] =>
  versTableau(sommaire2).flatMap((section, index) => {
    if (typeof section !== "object" || section === null) return []
    const { titreStruct, para, sommaire3 } = section as { titreStruct?: unknown; para?: unknown; sommaire3?: unknown }
    const courante = aplatirTitreStruct(titreStruct, parentIdSyceron, 2, index, para)
    if (!courante) return []
    return [courante, ...aplatirSommaire3(sommaire3, courante.idSyceron)]
  })

const aplatirSommaire1 = (
  sommaire1: unknown,
  parentIdSyceron: string | undefined
): SectionSommaire[] =>
  versTableau(sommaire1).flatMap((section, index) => {
    if (typeof section !== "object" || section === null) return []
    const { titreStruct, para, sommaire2, sommaire3 } = section as {
      titreStruct?: unknown
      para?: unknown
      sommaire2?: unknown
      sommaire3?: unknown
    }
    const courante = aplatirTitreStruct(titreStruct, parentIdSyceron, 1, index, para)
    if (!courante) return []
    return [
      courante,
      ...aplatirSommaire2(sommaire2, courante.idSyceron),
      ...aplatirSommaire3(sommaire3, courante.idSyceron),
    ]
  })

export const normaliserSommaire = (sommaire: Sommaire): SectionSommaire[] => [
  ...aplatirSommaire1(sommaire.sommaire1, undefined),
  ...aplatirSommaire2(sommaire.sommaire2, sommaire.presidentSeance["@_id_syceron"]),
  ...aplatirSommaire3(sommaire.sommaire3, sommaire.presidentSeance["@_id_syceron"]),
]
