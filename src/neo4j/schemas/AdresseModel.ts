import { ModelFactory } from "neogma"
import { neogma } from "../neo4jClient"

export const AdresseModel = ModelFactory({
  label: "Adresse",
  schema: {
    uid:{
      type: "string",
      required: true,
    },
    type:{
      type: "number",
      required: true,
    },
    typeLibelle:{
      type: "string",
      required: true,
    },
    poids:{
      type: "number",
    },
    adresseDeRattachement:{
      type: "string",
    },
    intitule:{
      type: "string",
    },
    numeroRue:{
      type: "string",
    },
    nomRue:{
      type: "string",
    },
    complementAdresse:{
      type: "string",
    },
    codePostal:{
      type: "string",
    },
    ville:{
      type: "string",
    },
    valElec:{
      type: "string",
    },
  }
}, neogma)  