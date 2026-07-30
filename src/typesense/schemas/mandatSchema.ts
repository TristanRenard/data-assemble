import type { CollectionCreateSchema } from "typesense"

export const mandatsTypesenseSchema: CollectionCreateSchema = {
  name: "mandats",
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
      name: "deputeUid",
      type: "string",
      reference: "acteurs.uid",
      facet: false,
    },
    {
      name: "deputeNomComplet",
      type: "string",
      facet: false,
    },
    {
      name: "organeUid",
      type: "string",
      reference: "organes.uid",
      facet: false,
    },
    {
      name: "organeType",
      type: "string",
      facet: true,
    },
    {
      name: "organeLibelle",
      type: "string",
      facet: false,
    },
    {
      name: "dateDebut",
      type: "int32",
      facet: true,
      optional: true,
      sort: true,
    },
    {
      name: "dateFin",
      type: "int32",
      facet: true,
      optional: true,
      sort: true,
    },
    {
      name: "qualite",
      type: "string",
      facet: true,
    },
  ],
  enable_nested_fields: true,
}