import { getTableColumns, sql } from "drizzle-orm"
import FastGlob from "fast-glob"
import { readFile } from "node:fs/promises"
import { exit } from "node:process"
import { client } from "../../db/db"
import { questionsSchema } from "../../db/schema"
import { QuestionEcriteSchema, type QuestionEcrite } from "../../types/17e/questionEcrite"


const pgClient = await client


const DOSSIER_DEPORTS = "data-json/17e/questions/Questions_ecrites"

type ResultatImport = {
  questions: QuestionEcrite[]
  erreurs: { chemin: string; message: string }[]
}

const chargerDeports = async (): Promise<ResultatImport> => {
  const chemins = await FastGlob(`${DOSSIER_DEPORTS}/*.json`)
  const questions: QuestionEcrite[] = []
  const erreurs: ResultatImport["erreurs"] = []

  for (const chemin of chemins) {
    const contenuBrut = await readFile(chemin, "utf-8")
    const json: unknown = JSON.parse(contenuBrut)

    const resultat = QuestionEcriteSchema.safeParse(json)

    if (resultat.success) {
      questions.push(resultat.data)
    } else {
      erreurs.push({
        chemin,
        message: resultat.error.issues.map((issue: { path: PropertyKey[]; message: string }) => `${issue.path.join(".")}: ${issue.message}`).join(", "),
      })
    }
  }

  return { questions, erreurs }
}

const main = async (): Promise<void> => {
  const { questions, erreurs } = await chargerDeports()
  let maxlength = 0

  const cleanQuestions = questions
    .map(q => q.question)
    .map((question) => {
      const minAttribs = []

      if (Array.isArray(question.minAttribs.minAttrib)) {
        question.minAttribs.minAttrib.forEach((attrib) => {
          minAttribs.push({
            typeJO: attrib.infoJO.typeJO,
            dateJO: attrib.infoJO.dateJO,
            pageJO: attrib.infoJO.pageJO,
            numJO: attrib.infoJO.numJO,
            urlLegifrance: attrib.infoJO.urlLegifrance,
            referenceNOR: attrib.infoJO.referenceNOR,
            organeRef: attrib.denomination.organeRef,
            abrege: attrib.denomination.abrege,
            developpe: attrib.denomination.developpe
          })
        })
      } else {
        minAttribs.push({
          typeJO: question.minAttribs.minAttrib.infoJO.typeJO,
          dateJO: question.minAttribs.minAttrib.infoJO.dateJO,
          pageJO: question.minAttribs.minAttrib.infoJO.pageJO,
          numJO: question.minAttribs.minAttrib.infoJO.numJO,
          urlLegifrance: question.minAttribs.minAttrib.infoJO.urlLegifrance,
          referenceNOR: question.minAttribs.minAttrib.infoJO.referenceNOR,
          organeRef: question.minAttribs.minAttrib.denomination.organeRef,
          abrege: question.minAttribs.minAttrib.denomination.abrege,
          developpe: question.minAttribs.minAttrib.denomination.developpe
        })
      }
      const q = []

      if (Array.isArray(question.textesQuestion.texteQuestion)) {
        q.push(...question.textesQuestion.texteQuestion.map((texteQuestion) => ({
          texteQuestionInfoJOTypeJO: texteQuestion.infoJO.typeJO,
          texteQuestionInfoJODateJO: texteQuestion.infoJO.dateJO,
          texteQuestionInfoJOPageJO: texteQuestion.infoJO.pageJO,
          texteQuestionInfoJONumJO: texteQuestion.infoJO.numJO,
          texteQuestionInfoJOUrlLegifrance: texteQuestion.infoJO.urlLegifrance,
          texteQuestionInfoJOReferenceNOR: texteQuestion.infoJO.referenceNOR,
          texteQuestion: texteQuestion.texte,
          texteQuestionEratum: texteQuestion.erratum ?? null
        })))
      } else {
        q.push({
          texteQuestionInfoJOTypeJO: question.textesQuestion.texteQuestion.infoJO.typeJO,
          texteQuestionInfoJODateJO: question.textesQuestion.texteQuestion.infoJO.dateJO,
          texteQuestionInfoJOPageJO: question.textesQuestion.texteQuestion.infoJO.pageJO,
          texteQuestionInfoJONumJO: question.textesQuestion.texteQuestion.infoJO.numJO,
          texteQuestionInfoJOUrlLegifrance: question.textesQuestion.texteQuestion.infoJO.urlLegifrance,
          texteQuestionInfoJOReferenceNOR: question.textesQuestion.texteQuestion.infoJO.referenceNOR,
          texteQuestion: question.textesQuestion.texteQuestion.texte,
          texteQuestionEratum: null
        })
      }

      const r = []

      if (typeof question.textesReponse !== "string") {
        if (Array.isArray(question.textesReponse.texteReponse)) {
          r.push(...question.textesReponse.texteReponse.map((texteReponse) => ({
            texteReponseInfoJOTypeJO: texteReponse.infoJO.typeJO,
            texteReponseInfoJODateJO: texteReponse.infoJO.dateJO,
            texteReponseInfoJOPageJO: texteReponse.infoJO.pageJO,
            texteReponseInfoJONumJO: texteReponse.infoJO.numJO,
            texteReponseInfoJOUrlLegifrance: texteReponse.infoJO.urlLegifrance,
            texteReponseInfoJOReferenceNOR: texteReponse.infoJO.referenceNOR,
            texteReponse: texteReponse.texte,
            texteReponseEratum: texteReponse.erratum ?? null,
          })))
        } else {
          r.push({
            texteReponseInfoJOTypeJO: question.textesReponse.texteReponse.infoJO.typeJO,
            texteReponseInfoJODateJO: question.textesReponse.texteReponse.infoJO.dateJO,
            texteReponseInfoJOPageJO: question.textesReponse.texteReponse.infoJO.pageJO,
            texteReponseInfoJONumJO: question.textesReponse.texteReponse.infoJO.numJO,
            texteReponseInfoJOUrlLegifrance: question.textesReponse.texteReponse.infoJO.urlLegifrance,
            texteReponseInfoJOReferenceNOR: question.textesReponse.texteReponse.infoJO.referenceNOR,
            texteReponse: question.textesReponse.texteReponse.texte,
            texteReponseEratum: null
          })
        }
      }

      return ({
        uid: question.uid,
        type: question.type,
        legislature: question.identifiant.legislature,
        numero: question.identifiant.numero,
        regime: question.identifiant.regime,
        questions: q,
        // texteQuestionInfoJOTypeJO: question.textesQuestion.texteQuestion.infoJO.typeJO,
        // texteQuestionInfoJODateJO: question.textesQuestion.texteQuestion.infoJO.dateJO,
        // texteQuestionInfoJOPageJO: question.textesQuestion.texteQuestion.infoJO.pageJO,
        // texteQuestionInfoJONumJO: question.textesQuestion.texteQuestion.infoJO.numJO,
        // texteQuestionInfoJOUrlLegifrance: question.textesQuestion.texteQuestion.infoJO.urlLegifrance,
        // texteQuestionInfoJOReferenceNOR: question.textesQuestion.texteQuestion.infoJO.referenceNOR,
        // texteQuestion: question.textesQuestion.texteQuestion.texte,
        // texteReponseInfoJOTypeJO: typeof question.textesReponse !== "string" ? question.textesReponse.texteReponse.infoJO.typeJO : null,
        // texteReponseInfoJODateJO: typeof question.textesReponse !== "string" ? question.textesReponse.texteReponse.infoJO.dateJO : null,
        // texteReponseInfoJOPageJO: typeof question.textesReponse !== "string" ? question.textesReponse.texteReponse.infoJO.pageJO.toString() : null,
        // texteReponseInfoJONumJO: typeof question.textesReponse !== "string" ? question.textesReponse.texteReponse.infoJO.numJO : null,
        // texteReponseInfoJOUrlLegifrance: typeof question.textesReponse !== "string" ? question.textesReponse.texteReponse.infoJO.urlLegifrance : null,
        // texteReponseInfoJOReferenceNOR: typeof question.textesReponse !== "string" ? question.textesReponse.texteReponse.infoJO.referenceNOR : null,
        texteReponse: typeof question.textesReponse !== "string" ? null : question.textesReponse,
        reponses: r,
        minIntAbrege: question.minInt.abrege,
        minIntDeveloppe: question.minInt.developpe,
        minIntOrganeRef: question.minInt.organeRef,
        minAttribs: minAttribs,
        indexationANRubrique: question.indexationAN.rubrique,
        indexationANTeteAnalyse: question.indexationAN.teteAnalyse,
        indexationANAnalyse: question.indexationAN.analyses.analyse,
        auteurRef: question.auteur.identite.acteurRef,
        auteurMandatRef: question.auteur.identite.mandatRef,
        auteurGroupeRef: question.auteur.groupe.organeRef,
        auteurGroupeDeveloppe: question.auteur.groupe.developpe,
        auteurGroupeAbrege: question.auteur.groupe.abrege
      })
    })



  const { id, uid, ...colonnesAMettreAJour } = getTableColumns(questionsSchema)
  const set = Object.fromEntries(
    Object.entries(colonnesAMettreAJour).map(([cle, colonne]) => [cle, sql.raw(`excluded."${colonne.name}"`)])
  )

  const TAILLE_LOT = 500
  console.log(`Import de ${cleanQuestions.length} organes en lots de ${TAILLE_LOT}...`)
  for (let i = 0; i < cleanQuestions.length; i += TAILLE_LOT) {
    const lot = cleanQuestions.slice(i, i + TAILLE_LOT)
    await pgClient
      .insert(questionsSchema)
      .values(lot)
      .onConflictDoUpdate({ target: questionsSchema.uid, set })
      .execute()

    console.log(`Lot ${i / TAILLE_LOT + 1} importé (${lot.length} organes)`)
  }

  console.log(`longueur maximale d'un deport: ${maxlength}`)
  console.log(`${questions.length} deports validés`)
  console.log(`${erreurs.length} erreurs de validation`)

  if (erreurs.length > 0) {
    console.log("premières erreurs:")
    erreurs.slice(0, 5).forEach((erreur) => console.log(`  ${erreur.chemin}: ${erreur.message}`))
  }
}
await main()
exit()