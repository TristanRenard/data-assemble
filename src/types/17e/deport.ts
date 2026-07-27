import * as z from "zod";


export const TypeCodeSchema = z.enum([
    "AMDT",
    "ART",
    "AUD",
    "AUTRE",
    "TEXTE",
]);
export type TypeCode = z.infer<typeof TypeCodeSchema>;


export const InstanceCodeSchema = z.enum([
    "COM",
    "SEA",
    "SEA_COM",
]);
export type InstanceCode = z.infer<typeof InstanceCodeSchema>;


export const InstanceLibelleSchema = z.enum([
    "Commission",
    "Séance publique",
    "Séance publique et Commission",
]);
export type InstanceLibelle = z.infer<typeof InstanceLibelleSchema>;


export const LectureCodeSchema = z.enum([
    "L1",
    "SO",
    "TL",
]);
export type LectureCode = z.infer<typeof LectureCodeSchema>;


export const LectureLibelleSchema = z.enum([
    "Première lecture",
    "Sans Objet",
    "Toutes lectures restantes",
]);
export type LectureLibelle = z.infer<typeof LectureLibelleSchema>;


export const PorteeCodeSchema = z.enum([
    "COMPLET",
    "DELIB",
    "VOTES",
]);
export type PorteeCode = z.infer<typeof PorteeCodeSchema>;


export const PorteeLibelleSchema = z.enum([
    "Prendre la parole sans prendre part aux votes",
    "Être absent pour la totalité du processus législatif concerné",
    "Être présent sans prendre la parole ni voter",
]);
export type PorteeLibelle = z.infer<typeof PorteeLibelleSchema>;


export const EncodingSchema = z.enum([
    "UTF-8",
]);
export type Encoding = z.infer<typeof EncodingSchema>;

export const TypeSchema = z.object({
    "code": TypeCodeSchema,
    "libelle": z.string(),
});
export type Type = z.infer<typeof TypeSchema>;

export const InstanceSchema = z.object({
    "code": InstanceCodeSchema,
    "libelle": InstanceLibelleSchema,
});
export type Instance = z.infer<typeof InstanceSchema>;

export const LectureSchema = z.object({
    "code": LectureCodeSchema,
    "libelle": LectureLibelleSchema,
});
export type Lecture = z.infer<typeof LectureSchema>;

export const PorteeSchema = z.object({
    "code": PorteeCodeSchema,
    "libelle": PorteeLibelleSchema,
});
export type Portee = z.infer<typeof PorteeSchema>;

export const XmlSchema = z.object({
    "@_version": z.string(),
    "@_encoding": EncodingSchema,
});
export type Xml = z.infer<typeof XmlSchema>;

export const CibleSchema = z.object({
    "type": TypeSchema,
    "referenceTextuelle": z.string(),
    "references": z.null(),
});
export type Cible = z.infer<typeof CibleSchema>;

export const DeportElementSchema = z.object({
    "uid": z.string(),
    "chronotag": z.number(),
    "legislature": z.number(),
    "refActeur": z.string(),
    "dateCreation": z.coerce.date(),
    "datePublication": z.union([z.coerce.date(), z.null()]),
    "portee": PorteeSchema,
    "lecture": LectureSchema,
    "instance": InstanceSchema,
    "cible": CibleSchema,
    "explication": z.string(),
    "@_xmlns": z.string(),
    "@_xmlns:xsi": z.string(),
});
export type DeportElement = z.infer<typeof DeportElementSchema>;

export const DeportSchema = z.object({
    "?xml": XmlSchema,
    "deport": z.array(DeportElementSchema),
});
export type Deport = z.infer<typeof DeportSchema>;
