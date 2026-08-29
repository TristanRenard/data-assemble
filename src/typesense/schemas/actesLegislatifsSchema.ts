import type { CollectionCreateSchema } from "typesense"

export const actesLegislatifsTypesenseSchema: CollectionCreateSchema = {
  name: "actesLegislatifs",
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
      name: "codeActe",
      type: "string",
      facet: false,
    },
    {
      name: "typeActe",
      type: "string",
      facet: true,
    },
    {
      name: "libelleActeCourt",
      type: "string",
      facet: false,
      sort: true,
    },
    {
      name: "libelleActeNomCanonique",
      type: "string",
      facet: false,
    },
    {
      name: "organeRef",
      type: "string",
      facet: true,
      reference: "organes.uid",
      optional: true,
    },
    {
      name: "organeRefString",
      type: "string",
      facet: true,
      optional: true,
    },
    {
      name: "dateActe",
      type: "int64",
      facet: true,
      optional: true,
      sort: true,
    },
  ],
  enable_nested_fields: true,
}