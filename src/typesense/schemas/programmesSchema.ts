import type { CollectionCreateSchema } from "typesense"

export const programmesTypesenseSchema: CollectionCreateSchema = {
  name: "programmes",
  fields: [
    {
      name: "id",
      type: "int32",
      facet: false,
    },
    {
      name: "programmeRef",
      type: "int32",
      facet: false,
    },
    {
      name: "libelle",
      type: "string",
      facet: true,
    },
    {
      name: "action",
      type: "string",
      facet: true,
    },
    {
      name: "poids",
      type: "int32",
      facet: false,
      sort: true,
      optional: true,
    },
    {
      name: "adresseDeRattachement",
      type: "string",
      facet: false,
      optional: true,
    },
    {
      name: "intitule",
      type: "string",
      facet: false,
      optional: true,
    },
    {
      name: "numeroRue",
      type: "string",
      facet: false,
      optional: true,
    },
    {
      name: "nomRue",
      type: "string",
      facet: false,
      optional: true,

    },
    {
      name: "complementAdresse",
      type: "string",
      facet: false,
      optional: true,
    },
    {
      name: "codePostal",
      type: "string",
      facet: true,
      optional: true,
    },
    {
      name: "ville",
      type: "string",
      facet: true,
      optional: true,
    },
    {
      name: "valElec",
      type: "string",
      facet: true,
      optional: true,
    }
  ],
  enable_nested_fields: true,
}