import { count, eq, inArray } from "drizzle-orm"
import { client } from "../../db/db"
import { organesSchema } from "../../db/schema"
import { typesenseClient } from "../../typesense/typesenseClient"

const pgClient = await client

const BATCH_SIZE = 1000

const organesCount = await pgClient.select({ count: count() }).from(organesSchema).where(eq(organesSchema.syncedInTypeSense, false)).then((result) => result[0].count)

console.log(`Found ${organesCount} organes to sync in TypeSense.`)

while (true) {
  const organesBatch = await pgClient.select().from(organesSchema).where(eq(organesSchema.syncedInTypeSense, false)).limit(BATCH_SIZE)

  if (organesBatch.length === 0) {
    break
  }

  console.log(`Syncing batch of ${organesBatch.length} organes to TypeSense...`)

  const typeSenseOrganesBatch = organesBatch.map((organe) => ({
    ...organe,
    id: organe.id.toString(), // Convert id to string for TypeSense
    //timestamp as int
    dateDebut: organe.dateDebut ? new Date(organe.dateDebut).getTime() : null,
    dateFin: organe.dateFin ? new Date(organe.dateFin).getTime() : null,
    dateAgrement: organe.dateAgrement ? new Date(organe.dateAgrement).getTime() : null,
    lastSyncedInNeo4j: undefined,
    lastSyncedInTypeSense: undefined,
    syncedInNeo4j: undefined,
    syncedInTypeSense: undefined,

  }))

  try {
    await typesenseClient.collections("organes").documents().import(typeSenseOrganesBatch, { action: "upsert" })

    const syncedIds = organesBatch.map((organe) => organe.uid)
    await pgClient.update(organesSchema).set({ syncedInTypeSense: true }).where(inArray(organesSchema.uid, syncedIds))
  } catch (error) {
    console.error("Error syncing organes batch to TypeSense:", error)
  }
}

console.log("All organes synced to TypeSense.")