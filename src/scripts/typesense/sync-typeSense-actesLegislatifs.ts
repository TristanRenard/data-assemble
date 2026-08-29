import { count, eq, inArray } from "drizzle-orm"
import { Errors } from "typesense"
import { client } from "../../db/db"
import { actesLegislatifsSchema } from "../../db/schema"
import { ignActesOrganes } from "../../typesense/ignores/ign-actes-organes"
import { typesenseClient } from "../../typesense/typesenseClient"

const pgClient = await client

const BATCH_SIZE = 1000

const actesLegslatifs = await pgClient.select({ count: count() }).from(actesLegislatifsSchema).where(eq(actesLegislatifsSchema.syncedInTypeSense, false)).then((result) => result[0].count)

console.log(`Found ${actesLegslatifs} actes legislatifs to sync in TypeSense.`)

while (true) {
  const actesLegBatch = await pgClient.select().from(actesLegislatifsSchema).where(eq(actesLegislatifsSchema.syncedInTypeSense, false)).limit(BATCH_SIZE)

  if (actesLegBatch.length === 0) {
    break
  }

  console.log(`Syncing batch of ${actesLegBatch.length} actes legislatifs to TypeSense...`)

  const typeSenseAdressesBatch = actesLegBatch.map((acteLeg) => ({
    ...acteLeg,
    id: acteLeg.id.toString(), // Convert id to string for TypeSense
    organeRef: ignActesOrganes.find((ignoredOrgane) => ignoredOrgane === acteLeg.organeRef) ? null : acteLeg.organeRef ,
    organeRefString: acteLeg.organeRef ? acteLeg.organeRef : null, // Add organeRefString field for TypeSense
    dateActe: acteLeg.dateActe ? new Date(acteLeg.dateActe).getTime() : null, // Convert date to timestamp for TypeSense
    lastSyncedInNeo4j: undefined,
    lastSyncedInTypeSense: undefined,
    syncedInNeo4j: undefined,
    syncedInTypeSense: undefined,

  }))

  try {
    await typesenseClient.collections("actesLegislatifs").documents().import(typeSenseAdressesBatch, { action: "upsert" })

    const syncedIds = typeSenseAdressesBatch.map((mandat) => mandat.uid)
    await pgClient.update(actesLegislatifsSchema).set({ syncedInTypeSense: true }).where(inArray(actesLegislatifsSchema.uid, syncedIds))
  } catch (error) {
    if (error instanceof Errors.ImportError) {
      const succeededIds = typeSenseAdressesBatch.filter((_, index) => error.importResults[index]?.success).map((acteLeg) => acteLeg.uid)

      if (succeededIds.length > 0) {
        await pgClient.update(actesLegislatifsSchema).set({ syncedInTypeSense: true }).where(inArray(actesLegislatifsSchema.uid, succeededIds))
      }

      console.error(
        "Error syncing actes legislatifs batch to TypeSense:",
        //   'PO44310`` not found in the collection `organes`.',
        error.importResults.filter((result: { success: boolean }) => !result.success).map(r=>r.error?.replace("Reference document having `uid:= `", "").replace("`` not found in the collection `organes`.", "").trim())
      )
    } else {
      console.error("Error syncing actes legislatifs batch to TypeSense:", error)
    }
  }
}

console.log("All actes legislatifs synced to TypeSense.")