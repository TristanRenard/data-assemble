import { count } from "drizzle-orm"
import { exit } from "node:process"
import { client } from "../../db/db"
import { adressesSchema } from "../../db/schema"
import { AdresseModel } from "../../neo4j/schemas/AdresseModel"


const pgClient = client


const BATCH_SIZE = 100

const adressesCount = await pgClient.select({count: count()}).from(adressesSchema).then((result) => result[0].count)

console.log(`Found ${adressesCount} adresses to sync in Neo4j.`)

for (let offset = 0; offset < adressesCount; offset += BATCH_SIZE) {
  const adressesBatch = await pgClient.select().from(adressesSchema).limit(BATCH_SIZE).offset(offset)

  console.log(`Syncing batch of ${adressesBatch.length} adresses to Neo4j...`)

  // set all null values to undefined to avoid inserting nulls into Neo4j
  const cleanadresses = adressesBatch.map((adresse) => ({
    uid: adresse.uid,
    type: adresse.type,
    typeLibelle: adresse.typeLibelle,
    poids: adresse.poids ?? undefined,
    adresseDeRattachement: adresse.adresseDeRattachement ?? undefined,
    intitule: adresse.intitule ?? undefined,
    numeroRue: adresse.numeroRue ?? undefined,
    nomRue: adresse.nomRue ?? undefined,
    complementAdresse: adresse.complementAdresse ?? undefined,
    codePostal: adresse.codePostal ?? undefined,
    ville: adresse.ville ?? undefined,
    valElec: adresse.valElec ?? undefined,
  }))


  await AdresseModel.createMany(cleanadresses, { merge: true, })
}

console.log("All adresses synced to Neo4j.")

exit()