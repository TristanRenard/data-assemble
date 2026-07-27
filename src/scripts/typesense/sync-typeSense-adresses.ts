import { count, eq, inArray } from "drizzle-orm"
import { client } from "../../db/db"
import { adressesSchema } from "../../db/schema"
import { typesenseClient } from "../../typesense/typesenseClient"

const pgClient = await client

const BATCH_SIZE = 1000

const adressesCount = await pgClient.select({count:count()}).from(adressesSchema).where(eq(adressesSchema.syncedInTypeSense, false)).then((result) => result[0].count)

console.log(`Found ${adressesCount} adresses to sync in TypeSense.`)

while (true) {
  const adressesBatch = await pgClient.select().from(adressesSchema).where(eq(adressesSchema.syncedInTypeSense, false)).limit(BATCH_SIZE)

  if (adressesBatch.length === 0) {
    break
  }

  console.log(`Syncing batch of ${adressesBatch.length} adresses to TypeSense...`)

  const typeSenseAdressesBatch = adressesBatch.map((adresse) => ({
    ...adresse,
    id: adresse.id.toString(), // Convert id to string for TypeSense
    lastSyncedInNeo4j:null,
    lastSyncedInTypeSense: null,
    syncedInNeo4j: null,
    syncedInTypeSense: null,

  }))

  try {
    await typesenseClient.collections("adresses").documents().import(typeSenseAdressesBatch, { action: "upsert" })

    const syncedIds = typeSenseAdressesBatch.map((adresse) => adresse.uid)
    await pgClient.update(adressesSchema).set({ syncedInTypeSense: true }).where(inArray(adressesSchema.uid, syncedIds))
  } catch (error) {
    console.error("Error syncing adresses batch to TypeSense:", error)
  }
}

console.log("All adresses synced to TypeSense.")