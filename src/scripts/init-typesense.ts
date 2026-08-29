import 'dotenv/config'
import { exit } from 'node:process'
import { client } from '../db/db'
import { actesLegislatifsSchema } from '../db/schema'
import { actesLegislatifsTypesenseSchema } from '../typesense/schemas/actesLegislatifsSchema'
import { typesenseClient } from "../typesense/typesenseClient"

const health = await typesenseClient.health.retrieve()
const pgClient = await client

console.log("TypeSense health status:", health.ok ? "OK" : "NOT OK")


// // -- Organes -----------------------------------------------------------------
// console.log("Resetting syncedInTypeSense flag for all organes...")
// await pgClient.update(organesSchema).set({ syncedInTypeSense: false })

// console.log("Deleting organes collection if it exists...")
// await typesenseClient.collections("organes").delete().catch((err) => {
//   if (err.httpStatus !== 404) {
//     throw err
//   }
// })

// console.log("Creating organes collection...")
// await typesenseClient.collections().create(organesTypesenseSchema)

// console.log("Organes collection created successfully.")


// // -- Adresses -----------------------------------------------------------------
// console.log("Resetting syncedInTypeSense flag for all adresses...")
// await pgClient.update(adressesSchema).set({ syncedInTypeSense: false })

// console.log("Deleting adresses collection if it exists...")
// await typesenseClient.collections("adresses").delete().catch((err) => {
//   if (err.httpStatus !== 404) {
//     throw err
//   }
// })

// console.log("Creating adresses collection...")
// await typesenseClient.collections().create(adressesTypesenseSchema)

// console.log("Adresses collection created successfully.")


// // -- Acteurs -----------------------------------------------------------------
// console.log("Resetting syncedInTypeSense flag for all acteurs...")
// await pgClient.update(acteursSchema).set({ syncedInTypeSense: false })

// console.log("Deleting acteurs collection if it exists...")
// await typesenseClient.collections("acteurs").delete().catch((err) => {
//   if (err.httpStatus !== 404) {
//     throw err
//   }
// })

// console.log("Creating acteurs collection...")
// await typesenseClient.collections().create(acteursTypesenseSchema)

// console.log("Acteurs collection created successfully.")


// // -- Mandats -----------------------------------------------------------------
// console.log("Resetting syncedInTypeSense flag for all mandats...")
// await pgClient.update(mandatsSchema).set({ syncedInTypeSense: false })

// console.log("Deleting mandats collection if it exists...")
// await typesenseClient.collections("mandats").delete().catch((err) => {
//   if (err.httpStatus !== 404) {
//     throw err
//   }
// })


// console.log("Creating mandats collection...")
// await typesenseClient.collections().create(mandatsTypesenseSchema)

// -- Actes Legislatifs -----------------------------------------------------------------
console.log("Resetting syncedInTypeSense flag for all actes legislatifs...")
await pgClient.update(actesLegislatifsSchema).set({ syncedInTypeSense: false })

console.log("Deleting actes legislatifs collection if it exists...")
await typesenseClient.collections("actesLegislatifs").delete().catch((err) => {
  if (err.httpStatus !== 404) {
    throw err
  }
})

console.log("Creating actes legislatifs collection...")
await typesenseClient.collections().create(actesLegislatifsTypesenseSchema)

console.log("Actes legislatifs collection created successfully.")

exit()
