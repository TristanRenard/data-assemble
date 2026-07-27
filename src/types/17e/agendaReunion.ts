import * as z from "zod";


export const EtatSchema = z.enum([
    "Annulé",
    "Confirmé",
    "Eventuel",
    "Supprimé",
]);
export type Etat = z.infer<typeof EtatSchema>;


export const FormatReunionSchema = z.enum([
    "Ordinaire",
]);
export type FormatReunion = z.infer<typeof FormatReunionSchema>;


export const QuantiemeSchema = z.enum([
    "Deuxième",
    "Première",
    "Troisième",
    "Unique",
]);
export type Quantieme = z.infer<typeof QuantiemeSchema>;


export const LieuRefSchema = z.string();
export type LieuRef = z.infer<typeof LieuRefSchema>;


export const NatureTravauxOdjSchema = z.enum([
    "ODJAN",
    "ODJPR",
    "ODJSN",
]);
export type NatureTravauxOdj = z.infer<typeof NatureTravauxOdjSchema>;


export const ProcedureSchema = z.enum([
    "discussion générale commune",
    "procédure d'examen simplifiée-Article 103",
    "procédure d'examen simplifiée-Article 106",
    "procédure de législation en commission-Article 107-1",
]);
export type Procedure = z.infer<typeof ProcedureSchema>;


export const TypePointOdjSchema = z.string();
export type TypePointOdj = z.infer<typeof TypePointOdjSchema>;


export const PointOdjXsiTypeSchema = z.enum([
    "podjReunion_type",
    "podjSeanceConfPres_type",
]);
export type PointOdjXsiType = z.infer<typeof PointOdjXsiTypeSchema>;


export const PresenceSchema = z.enum([
    "absent",
    "excusé",
    "présent",
]);
export type Presence = z.infer<typeof PresenceSchema>;


export const SessionRefSchema = z.enum([
    "SCR5A2024D1",
    "SCR5A2025E1",
    "SCR5A2025E2",
    "SCR5A2025O1",
    "SCR5A2026E1",
    "SCR5A2026O1",
]);
export type SessionRef = z.infer<typeof SessionRefSchema>;


export const TypeReunionSchema = z.enum([
    "GE",
]);
export type TypeReunion = z.infer<typeof TypeReunionSchema>;


export const ReunionXsiTypeSchema = z.enum([
    "reunionCommission_type",
    "reunionInitParlementaire_type",
    "seance_type",
]);
export type ReunionXsiType = z.infer<typeof ReunionXsiTypeSchema>;


export const EncodingSchema = z.enum([
    "UTF-8",
]);
export type Encoding = z.infer<typeof EncodingSchema>;

export const ChronoSchema = z.object({
    "creation": z.coerce.date(),
    "cloture": z.union([z.coerce.date(), z.null()]),
});
export type Chrono = z.infer<typeof ChronoSchema>;

export const IdentifiantsSchema = z.object({
    "numSeanceJO": z.union([z.number(), z.null()]),
    "idJO": z.union([z.number(), z.null()]),
    "quantieme": QuantiemeSchema,
    "DateSeance": z.string(),
});
export type Identifiants = z.infer<typeof IdentifiantsSchema>;

export const ListePaysSchema = z.object({
    "paysRef": z.union([z.array(z.string()), z.string()]),
});
export type ListePays = z.infer<typeof ListePaysSchema>;

export const LieuSchema = z.object({
    "lieuRef": z.union([LieuRefSchema, z.null()]),
    "libelleLong": z.union([z.number(), z.string()]),
});
export type Lieu = z.infer<typeof LieuSchema>;

export const ConvocationOdjClassSchema = z.object({
    "item": z.union([z.array(z.string()), z.string()]),
});
export type ConvocationOdjClass = z.infer<typeof ConvocationOdjClassSchema>;

export const PurpleDossiersLegislatifsRefsSchema = z.object({
    "dossierRef": z.union([z.array(z.string()), z.string()]),
});
export type PurpleDossiersLegislatifsRefs = z.infer<typeof PurpleDossiersLegislatifsRefsSchema>;

export const FluffyDossiersLegislatifsRefsSchema = z.object({
    "dossierRef": z.union([z.array(z.string()), z.string()]),
});
export type FluffyDossiersLegislatifsRefs = z.infer<typeof FluffyDossiersLegislatifsRefsSchema>;

export const ParticipantInterneSchema = z.object({
    "acteurRef": z.array(z.string()),
    "presence": PresenceSchema,
});
export type ParticipantInterne = z.infer<typeof ParticipantInterneSchema>;

export const PersonnesAuditionneesClassSchema = z.object({
    "personneAuditionnee": z.union([z.array(z.string()), z.string()]),
});
export type PersonnesAuditionneesClass = z.infer<typeof PersonnesAuditionneesClassSchema>;

export const XmlSchema = z.object({
    "@_version": z.string(),
    "@_encoding": EncodingSchema,
});
export type Xml = z.infer<typeof XmlSchema>;

export const CycleDeVieSchema = z.object({
    "etat": EtatSchema,
    "chrono": ChronoSchema,
});
export type CycleDeVie = z.infer<typeof CycleDeVieSchema>;

export const InfosReunionsInternationaleSchema = z.object({
    "estReunionInternationale": z.boolean(),
    "listePays": z.union([ListePaysSchema, z.null()]),
});
export type InfosReunionsInternationale = z.infer<typeof InfosReunionsInternationaleSchema>;

export const PointOdjElementSchema = z.object({
    "uid": z.string(),
    "cycleDeVie": CycleDeVieSchema,
    "objet": z.string(),
    "demandeurPoint": z.null(),
    "procedure": z.union([ProcedureSchema, z.null()]),
    "dossiersLegislatifsRefs": z.union([PurpleDossiersLegislatifsRefsSchema, z.string()]),
    "typePointODJ": TypePointOdjSchema,
    "comiteSecret": z.boolean(),
    "textesAssocies": z.string(),
    "@_xsi:type": PointOdjXsiTypeSchema,
    "natureTravauxODJ": NatureTravauxOdjSchema.optional(),
    "dateConfPres": z.string().optional(),
    "dateLettreMinistre": z.string().optional(),
});
export type PointOdjElement = z.infer<typeof PointOdjElementSchema>;

export const PurplePointOdjSchema = z.object({
    "uid": z.string(),
    "cycleDeVie": CycleDeVieSchema,
    "objet": z.string(),
    "demandeurPoint": z.null(),
    "procedure": z.union([ProcedureSchema, z.null()]),
    "dossiersLegislatifsRefs": z.union([FluffyDossiersLegislatifsRefsSchema, z.string()]),
    "typePointODJ": TypePointOdjSchema,
    "comiteSecret": z.boolean(),
    "textesAssocies": z.string(),
    "@_xsi:type": PointOdjXsiTypeSchema,
    "natureTravauxODJ": NatureTravauxOdjSchema.optional(),
    "dateConfPres": z.string().optional(),
});
export type PurplePointOdj = z.infer<typeof PurplePointOdjSchema>;

export const ParticipantsInternesClassSchema = z.object({
    "participantInterne": z.array(ParticipantInterneSchema),
});
export type ParticipantsInternesClass = z.infer<typeof ParticipantsInternesClassSchema>;

export const PointsOdjClassSchema = z.object({
    "pointODJ": z.union([z.array(PointOdjElementSchema), PurplePointOdjSchema]),
});
export type PointsOdjClass = z.infer<typeof PointsOdjClassSchema>;

export const ParticipantsSchema = z.object({
    "participantsInternes": z.union([ParticipantsInternesClassSchema, z.string()]),
    "personnesAuditionnees": z.union([PersonnesAuditionneesClassSchema, z.string()]),
});
export type Participants = z.infer<typeof ParticipantsSchema>;

export const OdjSchema = z.object({
    "convocationODJ": z.union([ConvocationOdjClassSchema, z.null()]),
    "resumeODJ": z.union([ConvocationOdjClassSchema, z.null()]),
    "pointsODJ": z.union([PointsOdjClassSchema, z.string()]).optional(),
});
export type Odj = z.infer<typeof OdjSchema>;

export const ReunionSchema = z.object({
    "uid": z.string(),
    "timeStampDebut": z.coerce.date(),
    "lieu": LieuSchema.optional(),
    "cycleDeVie": CycleDeVieSchema,
    "demandeur": z.null(),
    "organeReuniRef": z.string(),
    "participants": z.union([ParticipantsSchema, z.null()]),
    "visioConference": z.boolean(),
    "sessionRef": z.union([SessionRefSchema, z.null()]).optional(),
    "ouverturePresse": z.boolean().optional(),
    "captationVideo": z.boolean().optional(),
    "ODJ": OdjSchema,
    "compteRenduRef": z.union([z.null(), z.string()]).optional(),
    "formatReunion": FormatReunionSchema.optional(),
    "infosReunionsInternationale": InfosReunionsInternationaleSchema.optional(),
    "@_xmlns": z.string(),
    "@_xmlns:xsi": z.string(),
    "@_xsi:type": ReunionXsiTypeSchema,
    "timeStampFin": z.coerce.date().optional(),
    "typeReunion": TypeReunionSchema.optional(),
    "identifiants": IdentifiantsSchema.optional(),
});
export type Reunion = z.infer<typeof ReunionSchema>;

export const AgendaReunionSchema = z.object({
    "?xml": XmlSchema,
    "reunion": ReunionSchema,
});
export type AgendaReunion = z.infer<typeof AgendaReunionSchema>;
