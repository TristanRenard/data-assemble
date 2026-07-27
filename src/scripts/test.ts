import { typesenseClient } from "../typesense/typesenseClient"

const health = await typesenseClient.health.retrieve()

console.log("TypeSense health status:", health.ok ? "OK" : "NOT OK")
