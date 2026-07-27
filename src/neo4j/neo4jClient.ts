import 'dotenv/config'
import { Neogma } from "neogma"
import { logger } from "../logger"

console.log("Connecting to Neo4j...", process.env.NEO4J_URI)


export const neogma = new Neogma(
    {
        url: process.env.NEO4J_URI ||"",
        username: process.env.NEO4J_USER || "neo4j",
        password: process.env.NEO4J_PASSWORD || "password",
    },
    {
        logger: (message: string) => logger.child({ name: "neogma" }).debug(message),
    }
);