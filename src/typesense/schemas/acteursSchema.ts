import type { CollectionCreateSchema } from "typesense"

export const acteursTypesenseSchema: CollectionCreateSchema = {
  name: "acteurs",
  fields: [
    {
      name: "id",
      type: "int32",
      facet: false,
    },
    {
      name: "uid",
      type: "string",
      facet: false,
    },
    {
      name: "civilite",
      type: "string",
      facet: true,
      optional: true,
    },
    {
      name: "nom",
      type: "string",
      facet: false,
    },
    {
      name: "prenom",
      type: "string",
      facet: false,
    },
    {
      name: "alphaNom",
      type: "string",
      facet: false,
    },
    {
      name: "trigramme",
      type: "string",
      facet: false,
      optional: true,
    },
    {
      name: "dateNaissance",
      type: "int32",
      facet: true,
      optional: true,
    },
    {
      name: "departementNaissance",
      type: "string",
      facet: true,
      optional: true,
    },
    {
      name: "paysNaissance",
      type: "string",
      facet: true,
      optional: true,
    },
    {
      name: "villeNaissance",
      type: "string",
      facet: true,
      optional: true,
    },
    {
      name: "deces",
      type: "int32",
      facet: true,
      optional: true,
    },
    {
      name: "isAlive",
      type: "bool",
      facet: true,
    },
    {
      name: "profession",
      type: "string",
      facet: true,
      optional: true,
    },
    {
      name: "familleSocProc",
      type: "string",
      facet: true,
      optional: true,
    },
    {
      name: "categorieSocProc",
      type: "string",
      facet: true,
      optional: true,
    },
    {
      name: "uriHATVP",
      type: "string",
      facet: false,
      optional: true,
    },
    {
      name: "adressesUIDS",
      type: "string[]",
      reference: "adresses.uid",
      facet: false,
      optional: true,
    },
    {
      name: "mandatsUIDS",
      type: "string[]",
      facet: false,
      optional: true,
    }
  ],
  enable_nested_fields: true,
}