import * as z from "zod";


export const PurpleQualiteSchema = z.enum([
    "auteur",
    "cosignataire",
    "rapporteur",
    "rapporteur général",
    "rapporteur pour avis",
]);
export type PurpleQualite = z.infer<typeof PurpleQualiteSchema>;


export const PurpleOrganeRefSchema = z.enum([
    "PO230434",
    "PO384266",
    "PO44310",
    "PO44313",
    "PO644420",
    "PO717460",
    "PO78718",
    "PO791932",
    "PO838901",
]);
export type PurpleOrganeRef = z.infer<typeof PurpleOrganeRefSchema>;


export const ClasseCodeSchema = z.enum([
    "ALLOCUTION",
    "AVIS",
    "DECLARATION",
    "LETTRE",
    "MOTION",
    "PIONLOI",
    "PIONRES",
    "PRJLOI",
    "RAPINF",
    "RAPPORT",
    "RES",
]);
export type ClasseCode = z.infer<typeof ClasseCodeSchema>;


export const ElleSchema = z.enum([
    "Accord international",
    "Allocution",
    "Avis",
    "Avis du Conseil d'Etat",
    "Déclaration",
    "résolution",
    "Etude d'impact",
    "Lettre",
    "Motion",
    "Projet de loi",
    "Proposition de loi",
    "Proposition de résolution",
    "Rapport",
    "Rapport d'information",
    "Résolution",
]);
export type Elle = z.infer<typeof ElleSchema>;


export const DepotCodeSchema = z.enum([
    "ALLOCUTION",
    "DECLARGVT",
    "INITDEP",
    "INITNAV",
    "LRECT",
    "MOTION49-2",
    "MOTION49-3",
    "RAPAUT",
    "RAPINIT",
    "RAPTACOM",
]);
export type DepotCode = z.infer<typeof DepotCodeSchema>;


export const DepotLibelleSchema = z.enum([
    "Allocution",
    "Déclaration du Gouvernement",
    "Initiative en 1er Dépôt",
    "Initiative en Navette",
    "Lettre rectificative",
    "Motion de censure 49.2",
    "Motion de censure 49.3",
    "Rapport autonome",
    "Rapport sur un texte de commission",
    "Rapport sur une initiative",
]);
export type DepotLibelle = z.infer<typeof DepotLibelleSchema>;


export const EspeceCodeSchema = z.string();
export type EspeceCode = z.infer<typeof EspeceCodeSchema>;


export const StatutAdoptionSchema = z.enum([
    "ADOPTCOM",
    "ADOPTSEANCE",
    "REJETSEANCE",
]);
export type StatutAdoption = z.infer<typeof StatutAdoptionSchema>;


export const TypeCodeSchema = z.enum([
    "ACIN",
    "ALCN",
    "AVCE",
    "AVIS",
    "DECL",
    "ETDI",
    "LETT",
    "MION",
    "PION",
    "PNRE",
    "PRJL",
    "RAPP",
    "RINF",
    "RION",
]);
export type TypeCode = z.infer<typeof TypeCodeSchema>;


export const TypeCorrectionSchema = z.enum([
    "Rectifié",
]);
export type TypeCorrection = z.infer<typeof TypeCorrectionSchema>;


export const CommissionOrganeRefSchema = z.string();
export type CommissionOrganeRef = z.infer<typeof CommissionOrganeRefSchema>;


export const LibelleEditionEnumSchema = z.enum([
    "d'enquête",
    "des offices parlementaires",
    "tel quel",
    "Texte comparatif",
]);
export type LibelleEditionEnum = z.infer<typeof LibelleEditionEnumSchema>;


export const DenominationStructurelleSchema = z.string();
export type DenominationStructurelle = z.infer<typeof DenominationStructurelleSchema>;


export const FluffyQualiteSchema = z.enum([
    "rapporteur général",
    "rapporteur spécial",
]);
export type FluffyQualite = z.infer<typeof FluffyQualiteSchema>;


export const DossierRefSchema = z.enum([
    "DLR5L17N50198",
    "DLR5L17N52428",
]);
export type DossierRef = z.infer<typeof DossierRefSchema>;


export const FormuleSchema = z.enum([
    "sur le projet de loi de finances pour 2025 (n°324).",
    "sur le projet de loi de finances pour 2026 (n°1906).",
]);
export type Formule = z.infer<typeof FormuleSchema>;


export const XsiTypeSchema = z.enum([
    "accordInternational_Type",
    "avisConseilEtat_Type",
    "documentEtudeImpact_Type",
    "rapportParlementaire_Type",
    "texteLoi_Type",
]);
export type XsiType = z.infer<typeof XsiTypeSchema>;


export const LibelleThemeSchema = z.enum([
    "AUDIOVISUEL",
    "IMPOTS ET TAXES",
    "LOGEMENT ET HABITAT",
    "LOIS DE FINANCES RECTIFICATIVES",
    "SANTE PUBLIQUE",
]);
export type LibelleTheme = z.infer<typeof LibelleThemeSchema>;


export const ProvenanceSchema = z.enum([
    "Commission",
    "Séance",
    "Texte Déposé",
]);
export type Provenance = z.infer<typeof ProvenanceSchema>;


export const EncodingSchema = z.enum([
    "UTF-8",
]);
export type Encoding = z.infer<typeof EncodingSchema>;

export const PurpleActeurSchema = z.object({
    "acteurRef": z.array(z.string()),
    "qualite": PurpleQualiteSchema,
});
export type PurpleActeur = z.infer<typeof PurpleActeurSchema>;

export const PurpleOrganeSchema = z.object({
    "organeRef": z.string(),
});
export type PurpleOrgane = z.infer<typeof PurpleOrganeSchema>;

export const FluffyOrganeSchema = z.object({
    "organeRef": PurpleOrganeRefSchema,
});
export type FluffyOrgane = z.infer<typeof FluffyOrganeSchema>;

export const ClasseSchema = z.object({
    "code": ClasseCodeSchema,
    "libelle": ElleSchema,
});
export type Classe = z.infer<typeof ClasseSchema>;

export const DepotSchema = z.object({
    "code": DepotCodeSchema,
    "libelle": DepotLibelleSchema,
});
export type Depot = z.infer<typeof DepotSchema>;

export const EspeceSchema = z.object({
    "code": EspeceCodeSchema,
    "libelle": z.string(),
});
export type Espece = z.infer<typeof EspeceSchema>;

export const PurpleSousTypeSchema = z.object({
    "code": EspeceCodeSchema,
    "libelle": z.string().optional(),
    "libelleEdition": z.string().optional(),
});
export type PurpleSousType = z.infer<typeof PurpleSousTypeSchema>;

export const TypeSchema = z.object({
    "code": TypeCodeSchema,
    "libelle": ElleSchema,
});
export type Type = z.infer<typeof TypeSchema>;

export const CoSignataireActeurSchema = z.object({
    "acteurRef": z.array(z.string()),
});
export type CoSignataireActeur = z.infer<typeof CoSignataireActeurSchema>;

export const CoSignataireOrganeSchema = z.object({
    "organeRef": z.string(),
    "etApparentes": z.boolean(),
});
export type CoSignataireOrgane = z.infer<typeof CoSignataireOrganeSchema>;

export const PurpleCoSignataireSchema = z.object({
    "acteur": CoSignataireActeurSchema.optional(),
    "dateCosignature": z.string(),
    "dateRetraitCosignature": z.null(),
    "edite": z.boolean(),
    "organe": z.array(CoSignataireOrganeSchema).optional(),
});
export type PurpleCoSignataire = z.infer<typeof PurpleCoSignataireSchema>;

export const CorrectionSchema = z.object({
    "typeCorrection": TypeCorrectionSchema,
    "niveauCorrection": z.number(),
});
export type Correction = z.infer<typeof CorrectionSchema>;

export const PurpleChronoSchema = z.object({
    "dateCreation": z.union([z.coerce.date(), z.null()]),
    "dateDepot": z.union([z.coerce.date(), z.null()]),
    "datePublication": z.union([z.coerce.date(), z.null()]),
    "datePublicationWeb": z.union([z.coerce.date(), z.null()]),
});
export type PurpleChrono = z.infer<typeof PurpleChronoSchema>;

export const CommissionElementSchema = z.object({
    "organeRef": CommissionOrganeRefSchema,
    "amendable": z.boolean(),
    "dateLimiteDepot": z.null(),
});
export type CommissionElement = z.infer<typeof CommissionElementSchema>;

export const AmendementsSeanceSchema = z.object({
    "amendable": z.boolean(),
    "dateLimiteDepot": z.null(),
});
export type AmendementsSeance = z.infer<typeof AmendementsSeanceSchema>;

export const TentacledAuteurSchema = z.object({
    "acteur": PurpleActeurSchema.optional(),
    "organe": z.array(PurpleOrganeSchema).optional(),
});
export type TentacledAuteur = z.infer<typeof TentacledAuteurSchema>;

export const StickyAuteurSchema = z.object({
    "organe": z.array(FluffyOrganeSchema),
});
export type StickyAuteur = z.infer<typeof StickyAuteurSchema>;

export const FluffySousTypeSchema = z.object({
    "code": EspeceCodeSchema,
    "libelle": LibelleEditionEnumSchema.optional(),
    "libelleEdition": LibelleEditionEnumSchema.optional(),
});
export type FluffySousType = z.infer<typeof FluffySousTypeSchema>;

export const FluffyChronoSchema = z.object({
    "dateCreation": z.coerce.date(),
    "dateDepot": z.coerce.date(),
    "datePublication": z.union([z.coerce.date(), z.null()]),
    "datePublicationWeb": z.union([z.coerce.date(), z.null()]),
});
export type FluffyChrono = z.infer<typeof FluffyChronoSchema>;

export const FluffyActeurSchema = z.object({
    "acteurRef": z.array(z.string()),
    "qualite": FluffyQualiteSchema,
});
export type FluffyActeur = z.infer<typeof FluffyActeurSchema>;

export const OrganesReferentsElementSchema = z.object({
    "organeRef": CommissionOrganeRefSchema,
});
export type OrganesReferentsElement = z.infer<typeof OrganesReferentsElementSchema>;

export const FluffyClassificationSchema = z.object({
    "famille": z.null(),
    "type": TypeSchema,
    "sousType": z.null(),
    "statutAdoption": z.null(),
});
export type FluffyClassification = z.infer<typeof FluffyClassificationSchema>;

export const TentacledChronoSchema = z.object({
    "dateCreation": z.coerce.date(),
    "dateDepot": z.coerce.date(),
    "datePublication": z.union([z.coerce.date(), z.null()]),
    "datePublicationWeb": z.coerce.date(),
});
export type TentacledChrono = z.infer<typeof TentacledChronoSchema>;

export const PurpleImprimerieSchema = z.object({
    "ISSN": z.null(),
    "ISBN": z.null(),
    "DIAN": z.null(),
    "nbPage": z.number(),
    "prix": z.union([z.number(), z.null()]),
});
export type PurpleImprimerie = z.infer<typeof PurpleImprimerieSchema>;

export const PurpleNoticeSchema = z.object({
    "numNotice": z.number(),
    "formule": FormuleSchema,
    "adoptionConforme": z.boolean(),
});
export type PurpleNotice = z.infer<typeof PurpleNoticeSchema>;

export const TitresSchema = z.object({
    "titrePrincipal": z.string(),
    "titrePrincipalCourt": z.string(),
});
export type Titres = z.infer<typeof TitresSchema>;

export const FluffyImprimerieSchema = z.object({
    "ISSN": z.null(),
    "ISBN": z.null(),
    "DIAN": z.union([z.null(), z.string()]),
    "nbPage": z.union([z.number(), z.null()]),
    "prix": z.union([z.number(), z.null()]),
});
export type FluffyImprimerie = z.infer<typeof FluffyImprimerieSchema>;

export const FluffyNoticeSchema = z.object({
    "numNotice": z.number(),
    "formule": z.string(),
    "adoptionConforme": z.boolean(),
});
export type FluffyNotice = z.infer<typeof FluffyNoticeSchema>;

export const DocumentImprimerieSchema = z.object({
    "ISSN": z.union([z.null(), z.string()]),
    "ISBN": z.null(),
    "DIAN": z.union([z.number(), z.null(), z.string()]),
    "nbPage": z.union([z.number(), z.null()]),
    "prix": z.union([z.number(), z.null()]),
});
export type DocumentImprimerie = z.infer<typeof DocumentImprimerieSchema>;

export const ThemeSchema = z.object({
    "libelleTheme": LibelleThemeSchema,
});
export type Theme = z.infer<typeof ThemeSchema>;

export const MetadatasSchema = z.object({
    "dateSuppression": z.string(),
});
export type Metadatas = z.infer<typeof MetadatasSchema>;

export const DocumentNoticeSchema = z.object({
    "numNotice": z.number().optional(),
    "formule": z.string().optional(),
    "adoptionConforme": z.boolean(),
});
export type DocumentNotice = z.infer<typeof DocumentNoticeSchema>;

export const OrganesReferentsClassSchema = z.object({
    "organeRef": z.union([z.array(z.string()), CommissionOrganeRefSchema]),
});
export type OrganesReferentsClass = z.infer<typeof OrganesReferentsClassSchema>;

export const XmlSchema = z.object({
    "@_version": z.string(),
    "@_encoding": EncodingSchema,
});
export type Xml = z.infer<typeof XmlSchema>;

export const PurpleAuteurSchema = z.object({
    "acteur": PurpleActeurSchema.optional(),
    "organe": z.array(PurpleOrganeSchema).optional(),
});
export type PurpleAuteur = z.infer<typeof PurpleAuteurSchema>;

export const FluffyAuteurSchema = z.object({
    "acteur": PurpleActeurSchema.optional(),
    "organe": z.array(FluffyOrganeSchema).optional(),
});
export type FluffyAuteur = z.infer<typeof FluffyAuteurSchema>;

export const FamilleSchema = z.object({
    "depot": DepotSchema,
    "classe": ClasseSchema,
    "espece": EspeceSchema.optional(),
});
export type Famille = z.infer<typeof FamilleSchema>;

export const CoSignataireElementSchema = z.object({
    "acteur": CoSignataireActeurSchema.optional(),
    "dateCosignature": z.string(),
    "dateRetraitCosignature": z.union([z.null(), z.string()]),
    "edite": z.boolean(),
    "organe": z.array(CoSignataireOrganeSchema).optional(),
});
export type CoSignataireElement = z.infer<typeof CoSignataireElementSchema>;

export const DocumentCycleDeVieSchema = z.object({
    "chrono": PurpleChronoSchema,
});
export type DocumentCycleDeVie = z.infer<typeof DocumentCycleDeVieSchema>;

export const AmendementsCommissionSchema = z.object({
    "commission": z.union([z.array(CommissionElementSchema), CommissionElementSchema]),
});
export type AmendementsCommission = z.infer<typeof AmendementsCommissionSchema>;

export const PurpleAuteursSchema = z.object({
    "auteur": z.union([z.array(TentacledAuteurSchema), StickyAuteurSchema]),
});
export type PurpleAuteurs = z.infer<typeof PurpleAuteursSchema>;

export const PurpleClassificationSchema = z.object({
    "famille": z.null(),
    "type": TypeSchema,
    "sousType": z.union([FluffySousTypeSchema, z.null()]),
    "statutAdoption": z.union([StatutAdoptionSchema, z.null()]),
});
export type PurpleClassification = z.infer<typeof PurpleClassificationSchema>;

export const PurpleCycleDeVieSchema = z.object({
    "chrono": FluffyChronoSchema,
});
export type PurpleCycleDeVie = z.infer<typeof PurpleCycleDeVieSchema>;

export const AuteursAuteurClassSchema = z.object({
    "acteur": FluffyActeurSchema.optional(),
    "organe": z.array(OrganesReferentsElementSchema).optional(),
});
export type AuteursAuteurClass = z.infer<typeof AuteursAuteurClassSchema>;

export const FluffyCycleDeVieSchema = z.object({
    "chrono": TentacledChronoSchema,
});
export type FluffyCycleDeVie = z.infer<typeof FluffyCycleDeVieSchema>;

export const ThemesSchema = z.object({
    "theme": ThemeSchema,
    "@_niveau": z.string(),
});
export type Themes = z.infer<typeof ThemesSchema>;

export const DocumentAuteursSchema = z.object({
    "auteur": z.union([z.array(PurpleAuteurSchema), FluffyAuteurSchema]),
});
export type DocumentAuteurs = z.infer<typeof DocumentAuteursSchema>;

export const DocumentClassificationSchema = z.object({
    "famille": FamilleSchema,
    "type": TypeSchema,
    "sousType": z.union([PurpleSousTypeSchema, z.null()]),
    "statutAdoption": z.union([StatutAdoptionSchema, z.null()]),
});
export type DocumentClassification = z.infer<typeof DocumentClassificationSchema>;

export const CoSignatairesClassSchema = z.object({
    "coSignataire": z.union([z.array(CoSignataireElementSchema), PurpleCoSignataireSchema]),
});
export type CoSignatairesClass = z.infer<typeof CoSignatairesClassSchema>;

export const DepotAmendementsSchema = z.object({
    "amendementsSeance": AmendementsSeanceSchema,
    "amendementsCommission": AmendementsCommissionSchema.optional(),
});
export type DepotAmendements = z.infer<typeof DepotAmendementsSchema>;

export const FluffyAuteursSchema = z.object({
    "auteur": z.array(AuteursAuteurClassSchema),
});
export type FluffyAuteurs = z.infer<typeof FluffyAuteursSchema>;

export const IndexationSchema = z.object({
    "themes": ThemesSchema,
});
export type Indexation = z.infer<typeof IndexationSchema>;

export const FluffyDivisionSchema = z.object({
    "uid": z.string(),
    "legislature": z.number(),
    "cycleDeVie": FluffyCycleDeVieSchema,
    "denominationStructurelle": z.string(),
    "titres": TitresSchema,
    "divisions": z.string(),
    "dossierRef": DossierRefSchema,
    "redacteur": z.null(),
    "classification": FluffyClassificationSchema,
    "auteurs": FluffyAuteursSchema,
    "correction": z.null(),
    "notice": PurpleNoticeSchema,
    "indexation": z.null(),
    "imprimerie": PurpleImprimerieSchema,
    "rapportPublie": z.boolean(),
    "@_xsi:type": XsiTypeSchema,
});
export type FluffyDivision = z.infer<typeof FluffyDivisionSchema>;

export const FluffyDivisionsSchema = z.object({
    "division": z.array(FluffyDivisionSchema),
});
export type FluffyDivisions = z.infer<typeof FluffyDivisionsSchema>;

export const PurpleDivisionSchema = z.object({
    "uid": z.string(),
    "legislature": z.number(),
    "cycleDeVie": PurpleCycleDeVieSchema,
    "denominationStructurelle": DenominationStructurelleSchema,
    "titres": TitresSchema,
    "divisions": z.union([FluffyDivisionsSchema, z.string()]),
    "dossierRef": z.string(),
    "redacteur": z.null(),
    "classification": PurpleClassificationSchema,
    "auteurs": PurpleAuteursSchema,
    "organesReferents": z.union([OrganesReferentsElementSchema, z.string()]).optional(),
    "correction": z.union([CorrectionSchema, z.null()]),
    "notice": FluffyNoticeSchema,
    "indexation": z.null(),
    "imprimerie": FluffyImprimerieSchema,
    "coSignataires": z.string().optional(),
    "depotAmendements": z.null().optional(),
    "@_xsi:type": XsiTypeSchema,
    "rapportPublie": z.boolean().optional(),
});
export type PurpleDivision = z.infer<typeof PurpleDivisionSchema>;

export const PurpleDivisionsSchema = z.object({
    "division": z.array(PurpleDivisionSchema),
});
export type PurpleDivisions = z.infer<typeof PurpleDivisionsSchema>;

export const DocumentSchema = z.object({
    "uid": z.string(),
    "legislature": z.union([z.number(), z.null()]).optional(),
    "cycleDeVie": DocumentCycleDeVieSchema.optional(),
    "denominationStructurelle": ElleSchema.optional(),
    "provenance": ProvenanceSchema.optional(),
    "titres": TitresSchema.optional(),
    "divisions": z.union([PurpleDivisionsSchema, z.string()]).optional(),
    "dossierRef": z.string().optional(),
    "redacteur": z.null().optional(),
    "classification": DocumentClassificationSchema.optional(),
    "auteurs": DocumentAuteursSchema.optional(),
    "correction": z.union([CorrectionSchema, z.null()]).optional(),
    "notice": DocumentNoticeSchema.optional(),
    "indexation": z.union([IndexationSchema, z.null()]).optional(),
    "imprimerie": DocumentImprimerieSchema.optional(),
    "@_xmlns": z.string(),
    "@_xmlns:xsi": z.string(),
    "@_xsi:type": XsiTypeSchema,
    "organesReferents": z.union([OrganesReferentsClassSchema, z.string()]).optional(),
    "coSignataires": z.union([CoSignatairesClassSchema, z.string()]).optional(),
    "depotAmendements": z.union([DepotAmendementsSchema, z.null()]).optional(),
    "metadatas": MetadatasSchema.optional(),
    "rapportPublie": z.boolean().optional(),
});
export type Document = z.infer<typeof DocumentSchema>;

export const DossierDocumentSchema = z.object({
    "?xml": XmlSchema,
    "document": DocumentSchema,
});
export type DossierDocument = z.infer<typeof DossierDocumentSchema>;
