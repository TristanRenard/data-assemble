import { count, eq, inArray } from "drizzle-orm"
import { exit } from "node:process"
import { client } from "../../db/db"
import { acteursSchema } from "../../db/schema"
import { typesenseClient } from "../../typesense/typesenseClient"

const pgClient = await client

const BATCH_SIZE = 1000

const acteursCount = await pgClient.select({count:count()}).from(acteursSchema).where(eq(acteursSchema.syncedInTypeSense, false)).then((result) => result[0].count)

console.log(`Found ${acteursCount} acteurs to sync in TypeSense.`)

while (true) {
  const acteursBatch = await pgClient.select().from(acteursSchema).where(eq(acteursSchema.syncedInTypeSense, false)).limit(BATCH_SIZE)

  if (acteursBatch.length === 0) {
    break
  }

  console.log(`Syncing batch of ${acteursBatch.length} acteurs to TypeSense...`)

  const typeSenseActeursBatch = acteursBatch.map((acteur) => ({
    ...acteur,
    id: acteur.id.toString(), // Convert id to string for TypeSense
    dateNaissance: acteur.dateNaissance ? new Date(acteur.dateNaissance).getTime() : null, // Convert date to timestamp for TypeSense
    deces: acteur.deces ? new Date(acteur.deces).getTime() : null, // Convert date to timestamp for TypeSense
    isAlive: acteur.deces ? false : true, // Determine if the actor is alive based on the deces field
    adressesUIDS: acteur.adressesUIDS ? acteur.adressesUIDS.split(',') : [], // Split the comma-separated string into an array
    mandatsUIDS: acteur.mandatsUIDS ? acteur.mandatsUIDS.split(',') : [], // Split the comma-separated string into an array
    lastSyncedInNeo4j:null,
    lastSyncedInTypeSense: null,
    syncedInNeo4j: null,
    syncedInTypeSense: null,

  }))

  try {
    await typesenseClient.collections("acteurs").documents().import(typeSenseActeursBatch, { action: "upsert" })

    const syncedIds = typeSenseActeursBatch.map((acteur) => acteur.uid)
    await pgClient.update(acteursSchema).set({ syncedInTypeSense: true }).where(inArray(acteursSchema.uid, syncedIds))
  } catch (error) {
    console.error("Error syncing acteurs batch to TypeSense:", error)
  }
}

console.log("All acteurs synced to TypeSense.")

exit()