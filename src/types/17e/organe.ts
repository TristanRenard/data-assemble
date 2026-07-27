import * as z from "zod";


export const CodeTypeSchema = z.string();
export type CodeType = z.infer<typeof CodeTypeSchema>;


export const CodeEnumSchema = z.enum([
    "2A",
    "2B",
]);
export type CodeEnum = z.infer<typeof CodeEnumSchema>;


export const CodeNatureDepSchema = z.enum([
    "H",
    "M",
    "O",
    "T",
]);
export type CodeNatureDep = z.infer<typeof CodeNatureDepSchema>;


export const DepartementLibelleSchema = z.string();
export type DepartementLibelle = z.infer<typeof DepartementLibelleSchema>;


export const RegionLibelleSchema = z.string();
export type RegionLibelle = z.infer<typeof RegionLibelleSchema>;


export const TypeSchema = z.enum([
    "Collectivités d'outre-mer et Nouvelle-Calédonie",
    "Dom",
    "Français établis hors de France",
    "Métropolitain",
]);
export type Type = z.infer<typeof TypeSchema>;


export const OrganeParentSchema = z.string();
export type OrganeParent = z.infer<typeof OrganeParentSchema>;


export const PositionPolitiqueSchema = z.enum([
    "Majoritaire",
    "Minoritaire",
    "Opposition",
]);
export type PositionPolitique = z.infer<typeof PositionPolitiqueSchema>;


export const RegimeSchema = z.enum([
    "Assemblée consultative provisoire",
    "Assemblées nationales constituantes",
    "3ème République",
    "4ème République",
    "5ème République",
]);
export type Regime = z.infer<typeof RegimeSchema>;


export const XsiTypeSchema = z.enum([
    "GroupePolitique_type",
    "OrganeCirconscription_type",
    "OrganeExterne_Type",
    "OrganeExtraParlementaire_type",
    "OrganeParlementaireInternational",
    "OrganeParlementaire_Type",
]);
export type XsiType = z.infer<typeof XsiTypeSchema>;


export const EncodingSchema = z.enum([
    "UTF-8",
]);
export type Encoding = z.infer<typeof EncodingSchema>;

export const DepartementSchema = z.object({
    "codeNatureDep": z.union([CodeNatureDepSchema, z.null()]),
    "code": z.union([CodeEnumSchema, z.number(), z.null()]),
    "libelle": z.union([DepartementLibelleSchema, z.null()]),
});
export type Departement = z.infer<typeof DepartementSchema>;

export const RegionSchema = z.object({
    "type": z.union([TypeSchema, z.null()]),
    "libelle": z.union([RegionLibelleSchema, z.null()]),
});
export type Region = z.infer<typeof RegionSchema>;

export const ListePaysSchema = z.object({
    "paysRef": z.union([z.array(z.string()), z.string()]),
});
export type ListePays = z.infer<typeof ListePaysSchema>;

export const SecretariatSchema = z.object({
    "secretaire01": z.union([z.null(), z.string()]),
    "secretaire02": z.union([z.null(), z.string()]),
});
export type Secretariat = z.infer<typeof SecretariatSchema>;

export const ViMoDeSchema = z.object({
    "dateDebut": z.union([z.null(), z.string()]),
    "dateAgrement": z.union([z.null(), z.string()]),
    "dateFin": z.union([z.null(), z.string()]),
});
export type ViMoDe = z.infer<typeof ViMoDeSchema>;

export const XmlSchema = z.object({
    "@_version": z.string(),
    "@_encoding": EncodingSchema,
});
export type Xml = z.infer<typeof XmlSchema>;

export const LieuSchema = z.object({
    "region": RegionSchema,
    "departement": DepartementSchema,
});
export type Lieu = z.infer<typeof LieuSchema>;

export const OrganeElementSchema = z.object({
    "uid": z.string(),
    "codeType": CodeTypeSchema,
    "libelle": z.string(),
    "libelleEdition": z.union([z.null(), z.string()]),
    "libelleAbrege": z.string(),
    "libelleAbrev": z.union([z.number(), z.string()]),
    "viMoDe": ViMoDeSchema,
    "organeParent": z.union([OrganeParentSchema, z.null()]),
    "chambre": z.null().optional(),
    "regime": z.union([RegimeSchema, z.null()]).optional(),
    "legislature": z.union([z.number(), z.null()]).optional(),
    "secretariat": SecretariatSchema.optional(),
    "@_xmlns": z.string(),
    "@_xmlns:xsi": z.string(),
    "@_xsi:type": XsiTypeSchema,
    "regimeJuridique": z.union([z.null(), z.string()]).optional(),
    "siteInternet": z.union([z.null(), z.string()]).optional(),
    "nombreReunionsAnnuelles": z.union([z.number(), z.null()]).optional(),
    "preseance": z.union([z.number(), z.null()]).optional(),
    "organePrecedentRef": z.union([z.null(), z.string()]).optional(),
    "numero": z.union([z.number(), z.null()]).optional(),
    "lieu": LieuSchema.optional(),
    "positionPolitique": z.union([PositionPolitiqueSchema, z.null()]).optional(),
    "couleurAssociee": z.union([z.null(), z.string()]).optional(),
    "listePays": z.union([ListePaysSchema, z.null()]).optional(),
});
export type OrganeElement = z.infer<typeof OrganeElementSchema>;

export const OrganeSchema = z.object({
    "?xml": XmlSchema,
    "organe": z.array(OrganeElementSchema),
});
export type Organe = z.infer<typeof OrganeSchema>;
