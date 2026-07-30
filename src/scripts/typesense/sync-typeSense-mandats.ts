import { count, eq, inArray } from "drizzle-orm"
import { client } from "../../db/db"
import { mandatsSchema } from "../../db/schema"
import { typesenseClient } from "../../typesense/typesenseClient"

const pgClient = await client

const BATCH_SIZE = 1000

const mandatsCount = await pgClient.select({ count: count() }).from(mandatsSchema).where(eq(mandatsSchema.syncedInTypeSense, false)).then((result) => result[0].count)

console.log(`Found ${mandatsCount} mandats to sync in TypeSense.`)

while (true) {
  const mandatsBatch = await pgClient.select().from(mandatsSchema).where(eq(mandatsSchema.syncedInTypeSense, false)).limit(BATCH_SIZE)

  if (mandatsBatch.length === 0) {
    break
  }

  console.log(`Syncing batch of ${mandatsBatch.length} mandats to TypeSense...`)

  const typeSenseAdressesBatch = mandatsBatch.map((mandat) => ({
    ...mandat,
    id: mandat.id.toString(), // Convert id to string for TypeSense
    dateDebut: mandat.dateDebut ? new Date(mandat.dateDebut).getTime() : null, // Convert date to timestamp for TypeSense
    dateFin: mandat.dateFin ? new Date(mandat.dateFin).getTime() : null, // Convert date to timestamp for TypeSense
    lastSyncedInNeo4j: undefined,
    lastSyncedInTypeSense: undefined,
    syncedInNeo4j: undefined,
    syncedInTypeSense: undefined,

  }))

  try {
    await typesenseClient.collections("mandats").documents().import(typeSenseAdressesBatch, { action: "upsert" })

    const syncedIds = typeSenseAdressesBatch.map((mandat) => mandat.uid)
    await pgClient.update(mandatsSchema).set({ syncedInTypeSense: true }).where(inArray(mandatsSchema.uid, syncedIds))
  } catch (error) {
    console.error("Error syncing mandats batch to TypeSense:", error)
  }
}

console.log("All mandats synced to TypeSense.")