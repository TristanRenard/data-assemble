import { count } from "drizzle-orm"
import { client } from "../../db/db"
import { acteursSchema } from "../../db/schema"
import { ActeursModel } from "../../neo4j/schemas/ActeursModel"


const pgClient = client


const BATCH_SIZE = 100

const acteursCount = await pgClient.select({count: count()}).from(acteursSchema).then((result) => result[0].count)

console.log(`Found ${acteursCount} acteurs to sync in Neo4j.`)

for (let offset = 0; offset < acteursCount; offset += BATCH_SIZE) {
  const acteursBatch = await pgClient.select().from(acteursSchema).limit(BATCH_SIZE).offset(offset)

  console.log(`Syncing batch of ${acteursBatch.length} acteurs to Neo4j...`)

  // set all null values to undefined to avoid inserting nulls into Neo4j
  const cleanActeurs = acteursBatch.map((acteur) => ({
    uid: acteur.uid,
    nom: acteur.nom,
    prenom: acteur.prenom,
    alphaNom: acteur.alphaNom,
    civilite: acteur.civilite ?? undefined,
    trigramme: acteur.trigramme ?? undefined,
    dateNaissance: acteur.dateNaissance ? new Date(acteur.dateNaissance).toISOString() : undefined,
    departementNaissance: acteur.departementNaissance ?? undefined,
    paysNaissance: acteur.paysNaissance ?? undefined,
    villeNaissance: acteur.villeNaissance ?? undefined, 
    deces: acteur.deces ? new Date(acteur.deces).toISOString() : undefined,
    profession: acteur.profession ?? undefined,
    familleSocProc: acteur.familleSocProc ?? undefined,
    categorieSocProc: acteur.categorieSocProc ?? undefined,
    uriHATVP: acteur.uriHATVP ?? undefined,
  }))


  await ActeursModel.createMany(cleanActeurs, { merge: true, })
}

console.log("All acteurs synced to Neo4j.")