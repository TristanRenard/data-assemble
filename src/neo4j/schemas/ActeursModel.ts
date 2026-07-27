import { ModelFactory } from "neogma"
import { neogma } from "../neo4jClient"

export const ActeursModel = ModelFactory({
  label: "Acteurs",
  schema: {
    uid:{
      type: "string",
      required: true,
    },
    civilite:{
      type: "string",
    },
    nom:{
      type: "string",
      required: true,
    },
    prenom:{
      type: "string",
      required: true,
    },
    alphaNom:{
      type: "string",
      required: true,
    },
    trigramme:{
      type: "string",
    },
    dateNaissance:{
      type: "string",
    },
    departementNaissance:{
      type: "string",
    },
    paysNaissance:{
      type: "string",
    },
    villeNaissance:{
      type: "string",
    },
    deces:{
      type: "string",
    },
    profession:{
      type: "string",
    },
    familleSocProc:{
      type: "string",
    },
    categorieSocProc:{
      type: "string",
    },
    uriHATVP:{
      type: "string",
    },
  }
}, neogma)