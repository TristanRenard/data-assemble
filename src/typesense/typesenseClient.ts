import { Client } from "typesense"

const apiKey = process.env.TYPESENSE_API_KEY
const host = process.env.TYPESENSE_HOST || ""

console.log("TYPESENSE_HOST:", host)
console.log("TYPESENSE_API_KEY:", apiKey ||"not set")

if (!apiKey) {
  throw new Error("Missing TYPESENSE_API_KEY environment variable")
}

export const typesenseClient = new Client({
  nodes: [{ host: host, port: 443, protocol: "https" }],
  apiKey,
  connectionTimeoutSeconds: 30,
})