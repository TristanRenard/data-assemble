import * as z from "zod";


export const AbregeSchema = z.enum([
    "DEM",
    "DR",
    "ECOS",
    "EPR",
    "GDR",
    "HOR",
    "LFI-NFP",
    "LIOT",
    "NI",
    "RN",
    "SOC",
    "UDDPLR",
    "UDR",
]);
export type Abrege = z.infer<typeof AbregeSchema>;


export const DeveloppeSchema = z.enum([
    "Droite Républicaine",
    "Ensemble pour la République",
    "Gauche Démocrate et Républicaine",
    "Horizons & Indépendants",
    "La France insoumise - Nouveau Front Populaire",
    "Les Démocrates",
    "Libertés, Indépendants, Outre-mer et Territoires",
    "Non inscrit",
    "Rassemblement National",
    "Socialistes et apparentés",
    "UDR",
    "Union des droites pour la République",
    "Écologiste et Social",
]);
export type Developpe = z.infer<typeof DeveloppeSchema>;


export const GroupeOrganeRefSchema = z.enum([
    "PO840056",
    "PO845401",
    "PO845407",
    "PO845413",
    "PO845419",
    "PO845425",
    "PO845439",
    "PO845454",
    "PO845470",
    "PO845485",
    "PO845514",
    "PO847173",
    "PO872880",
]);
export type GroupeOrganeRef = z.infer<typeof GroupeOrganeRefSchema>;


export const CodeClotureSchema = z.enum([
    "AU",
    "FM",
    "ID",
    "REP_PUB",
]);
export type CodeCloture = z.infer<typeof CodeClotureSchema>;


export const PurpleTypeJoSchema = z.enum([
    "JO_LOI_DECRET",
    "JO_QUESTION",
]);
export type PurpleTypeJo = z.infer<typeof PurpleTypeJoSchema>;


export const LibelleClotureSchema = z.enum([
    "Fin de mandat",
    "Retrait pour cause de question identique",
    "Retrait à l'initiative de l'auteur",
    "Réponse publiée",
]);
export type LibelleCloture = z.infer<typeof LibelleClotureSchema>;


export const RegimeSchema = z.enum([
    "5eme Republique",
]);
export type Regime = z.infer<typeof RegimeSchema>;


export const MinIntOrganeRefSchema = z.string();
export type MinIntOrganeRef = z.infer<typeof MinIntOrganeRefSchema>;


export const FluffyTypeJoSchema = z.enum([
    "",
    "JO_QUESTION",
]);
export type FluffyTypeJo = z.infer<typeof FluffyTypeJoSchema>;


export const TypeSchema = z.enum([
    "QE",
]);
export type Type = z.infer<typeof TypeSchema>;


export const XsiTypeSchema = z.enum([
    "QuestionEcrite_Type",
]);
export type XsiType = z.infer<typeof XsiTypeSchema>;


export const EncodingSchema = z.enum([
    "UTF-8",
]);
export type Encoding = z.infer<typeof EncodingSchema>;

export const GroupeSchema = z.object({
    "organeRef": GroupeOrganeRefSchema,
    "abrege": AbregeSchema,
    "developpe": DeveloppeSchema,
});
export type Groupe = z.infer<typeof GroupeSchema>;

export const IdentiteSchema = z.object({
    "acteurRef": z.array(z.string()),
    "mandatRef": z.string(),
});
export type Identite = z.infer<typeof IdentiteSchema>;

export const ClotureInfoJoSchema = z.object({
    "typeJO": PurpleTypeJoSchema,
    "dateJO": z.string(),
    "pageJO": z.number(),
    "numJO": z.number(),
    "urlLegifrance": z.string(),
    "referenceNOR": z.string(),
});
export type ClotureInfoJo = z.infer<typeof ClotureInfoJoSchema>;

export const IdentifiantSchema = z.object({
    "numero": z.number(),
    "regime": RegimeSchema,
    "legislature": z.number(),
});
export type Identifiant = z.infer<typeof IdentifiantSchema>;

export const AnalysesSchema = z.object({
    "analyse": z.string(),
});
export type Analyses = z.infer<typeof AnalysesSchema>;

export const MinIntSchema = z.object({
    "organeRef": MinIntOrganeRefSchema,
    "abrege": z.string(),
    "developpe": z.string(),
});
export type MinInt = z.infer<typeof MinIntSchema>;

export const MinAttribInfoJoSchema = z.object({
    "typeJO": PurpleTypeJoSchema,
    "dateJO": z.string(),
    "pageJO": z.string(),
    "numJO": z.string(),
    "urlLegifrance": z.string(),
    "referenceNOR": z.string(),
});
export type MinAttribInfoJo = z.infer<typeof MinAttribInfoJoSchema>;

export const RenouvellementInfoJoSchema = z.object({
    "typeJO": PurpleTypeJoSchema,
    "dateJO": z.string(),
    "pageJO": z.string(),
    "numJO": z.number(),
    "urlLegifrance": z.string(),
    "referenceNOR": z.string(),
});
export type RenouvellementInfoJo = z.infer<typeof RenouvellementInfoJoSchema>;

export const SignalementInfoJoSchema = z.object({
    "typeJO": FluffyTypeJoSchema,
    "dateJO": z.string(),
    "pageJO": z.string(),
    "numJO": z.number(),
    "urlLegifrance": z.string(),
    "referenceNOR": z.string(),
});
export type SignalementInfoJo = z.infer<typeof SignalementInfoJoSchema>;

export const TexteQuestionElementSchema = z.object({
    "infoJO": ClotureInfoJoSchema,
    "texte": z.string(),
    "erratum": z.string().optional(),
});
export type TexteQuestionElement = z.infer<typeof TexteQuestionElementSchema>;

export const PurpleTexteSchema = z.object({
    "infoJO": ClotureInfoJoSchema,
    "texte": z.string(),
});
export type PurpleTexte = z.infer<typeof PurpleTexteSchema>;

export const TextesReponseClassSchema = z.object({
    "texteReponse": z.union([z.array(TexteQuestionElementSchema), PurpleTexteSchema]),
});
export type TextesReponseClass = z.infer<typeof TextesReponseClassSchema>;

export const XmlSchema = z.object({
    "@_version": z.string(),
    "@_encoding": EncodingSchema,
});
export type Xml = z.infer<typeof XmlSchema>;

export const AuteurSchema = z.object({
    "identite": IdentiteSchema,
    "groupe": GroupeSchema,
});
export type Auteur = z.infer<typeof AuteurSchema>;

export const ClotureClassSchema = z.object({
    "codeCloture": CodeClotureSchema,
    "libelleCloture": LibelleClotureSchema,
    "dateCloture": z.string(),
    "infoJO": z.union([ClotureInfoJoSchema, z.null()]),
});
export type ClotureClass = z.infer<typeof ClotureClassSchema>;

export const IndexationAnSchema = z.object({
    "rubrique": z.string(),
    "teteAnalyse": z.string(),
    "analyses": AnalysesSchema,
});
export type IndexationAn = z.infer<typeof IndexationAnSchema>;

export const MinAttribElementSchema = z.object({
    "infoJO": MinAttribInfoJoSchema,
    "denomination": MinIntSchema,
});
export type MinAttribElement = z.infer<typeof MinAttribElementSchema>;

export const RenouvellementElementSchema = z.object({
    "infoJO": RenouvellementInfoJoSchema,
});
export type RenouvellementElement = z.infer<typeof RenouvellementElementSchema>;

export const SignalementClassSchema = z.object({
    "dateDepotSignal": z.string(),
    "infoJO": SignalementInfoJoSchema,
});
export type SignalementClass = z.infer<typeof SignalementClassSchema>;

export const TextesQuestionSchema = z.object({
    "texteQuestion": z.union([z.array(TexteQuestionElementSchema), PurpleTexteSchema]),
});
export type TextesQuestion = z.infer<typeof TextesQuestionSchema>;

export const MinAttribsSchema = z.object({
    "minAttrib": z.union([z.array(MinAttribElementSchema), MinAttribElementSchema]),
});
export type MinAttribs = z.infer<typeof MinAttribsSchema>;

export const RenouvellementsClassSchema = z.object({
    "renouvellement": z.union([z.array(RenouvellementElementSchema), RenouvellementElementSchema]),
});
export type RenouvellementsClass = z.infer<typeof RenouvellementsClassSchema>;

export const QuestionSchema = z.object({
    "uid": z.string(),
    "identifiant": IdentifiantSchema,
    "type": TypeSchema,
    "indexationAN": IndexationAnSchema,
    "auteur": AuteurSchema,
    "minInt": MinIntSchema,
    "minAttribs": MinAttribsSchema,
    "textesQuestion": TextesQuestionSchema,
    "textesReponse": z.union([TextesReponseClassSchema, z.string()]),
    "cloture": z.union([ClotureClassSchema, z.string()]),
    "signalement": z.union([SignalementClassSchema, z.string()]),
    "renouvellements": z.union([RenouvellementsClassSchema, z.string()]),
    "@_xmlns": z.string(),
    "@_xmlns:xsi": z.string(),
    "@_xsi:type": XsiTypeSchema,
});
export type Question = z.infer<typeof QuestionSchema>;

export const QuestionEcriteSchema = z.object({
    "?xml": XmlSchema,
    "question": QuestionSchema,
});
export type QuestionEcrite = z.infer<typeof QuestionEcriteSchema>;
