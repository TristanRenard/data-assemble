import { eq } from "drizzle-orm"
import { client } from "../db/db"
import { acteursSchema } from "../db/schema"

const drizzleClient = client

const depute = await drizzleClient
  .select()
  .from(acteursSchema)
  .where(eq(acteursSchema.uid, "PA2150"))

console.log(depute)