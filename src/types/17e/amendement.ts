import * as z from "zod";


export const AccordGouvernementDepotHorsDelaiSchema = z.enum([
    "Accord",
    "Sans objet",
]);
export type AccordGouvernementDepotHorsDelai = z.infer<typeof AccordGouvernementDepotHorsDelaiSchema>;


export const ActionSchema = z.enum([
    "création",
    "modification",
    "suppression",
]);
export type Action = z.infer<typeof ActionSchema>;


export const LigneCreditLibelleSchema = z.enum([
    "dont Démarches interministérielles et communication",
    "dont titre 2",
    "dont titre 3",
]);
export type LigneCreditLibelle = z.infer<typeof LigneCreditLibelleSchema>;


export const CodeSchema = z.string();
export type Code = z.infer<typeof CodeSchema>;


export const EtatLibelleSchema = z.enum([
    "A discuter",
    "Discuté",
    "En traitement",
    "Irrecevable",
    "Irrecevable 40",
    "Retiré",
]);
export type EtatLibelle = z.infer<typeof EtatLibelleSchema>;


export const SortSchema = z.string();
export type Sort = z.infer<typeof SortSchema>;


export const TypePositionSchema = z.enum([
    "Dernier",
    "Milieu",
    "Premier",
]);
export type TypePosition = z.infer<typeof TypePositionSchema>;


export const PrefixeOrganeExamenSchema = z.enum([
    "AN",
    "CION_AFETR",
    "CION-CEDU",
    "CION_DEF",
    "CION-DVP",
    "CION-ECO",
    "CION_FIN",
    "CION_LOIS",
    "CION-SOC",
    "CSCYBER",
    "CSLOFINAP",
    "CSPROENF",
    "CSVIEECO",
]);
export type PrefixeOrganeExamen = z.infer<typeof PrefixeOrganeExamenSchema>;


export const AlineaAvantAApresSchema = z.enum([
    "A",
    "Apres",
    "Avant",
]);
export type AlineaAvantAApres = z.infer<typeof AlineaAvantAApresSchema>;


export const DivisionAvantAApresSchema = z.enum([
    "A",
    "Après",
    "Avant",
]);
export type DivisionAvantAApres = z.infer<typeof DivisionAvantAApresSchema>;


export const DivisionRattacheeSchema = z.enum([
    "ARTICLE 14",
    "ARTICLE 17",
    "ARTICLE 3",
    "ARTICLE 4",
    "ARTICLE 42",
    "ARTICLE 43",
    "ARTICLE 44",
    "ARTICLE 45",
    "ARTICLE 49",
    "ARTICLE 5",
    "ARTICLE 51",
    "ARTICLE 52",
    "ARTICLE 6",
    "ARTICLE 7",
    "ARTICLE PREMIER",
]);
export type DivisionRattachee = z.infer<typeof DivisionRattacheeSchema>;


export const DivisionTypeSchema = z.enum([
    "ANNEXE",
    "ARTICLE",
    "CHAPITRE",
    "TITRE",
]);
export type DivisionType = z.infer<typeof DivisionTypeSchema>;


export const CodeEtatSchema = z.enum([
    "B",
    "C",
    "D",
]);
export type CodeEtat = z.infer<typeof CodeEtatSchema>;


export const CodeMissionMinefiSchema = z.string();
export type CodeMissionMinefi = z.infer<typeof CodeMissionMinefiSchema>;


export const NomSchema = z.enum([
    "PDF",
]);
export type Nom = z.infer<typeof NomSchema>;


export const TypeMimeTypeSchema = z.enum([
    "application",
]);
export type TypeMimeType = z.infer<typeof TypeMimeTypeSchema>;


export const ActeurRefSchema = z.string();
export type ActeurRef = z.infer<typeof ActeurRefSchema>;


export const AuteurRapporteurOrganeRefSchema = z.enum([
    "PO419604",
    "PO419610",
    "PO419865",
    "PO420120",
    "PO59046",
    "PO59047",
    "PO59048",
    "PO59051",
]);
export type AuteurRapporteurOrganeRef = z.infer<typeof AuteurRapporteurOrganeRefSchema>;


export const GouvernementRefSchema = z.enum([
    "PO847639",
    "PO855052",
    "PO873634",
]);
export type GouvernementRef = z.infer<typeof GouvernementRefSchema>;


export const GroupePolitiqueRefSchema = z.enum([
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
export type GroupePolitiqueRef = z.infer<typeof GroupePolitiqueRefSchema>;


export const TypeAuteurSchema = z.enum([
    "Député",
    "Gouvernement",
    "Rapporteur",
]);
export type TypeAuteur = z.infer<typeof TypeAuteurSchema>;

export const PurpleLigneCreditSchema = z.object({
    "id": z.string(),
    "libelle": LigneCreditLibelleSchema,
    "autorisationEngagement": z.string(),
    "creditPaiement": z.string(),
    "action": ActionSchema,
});
export type PurpleLigneCredit = z.infer<typeof PurpleLigneCreditSchema>;

export const FluffyLigneCreditSchema = z.object({
    "id": z.string(),
    "libelle": LigneCreditLibelleSchema,
    "autorisationEngagementSupplementaire": z.string(),
    "creditPaiementSupplementaire": z.string(),
    "autorisationEngagementAnnule": z.string(),
    "creditPaiementAnnule": z.string(),
    "action": ActionSchema,
});
export type FluffyLigneCredit = z.infer<typeof FluffyLigneCreditSchema>;

export const TotalSchema = z.object({
    "supplementaire": z.string(),
    "annule": z.string(),
    "solde": z.string(),
});
export type Total = z.infer<typeof TotalSchema>;

export const EtatSchema = z.object({
    "code": CodeSchema,
    "libelle": EtatLibelleSchema,
});
export type Etat = z.infer<typeof EtatSchema>;

export const SousEtatSchema = z.object({
    "code": CodeSchema,
    "libelle": SortSchema,
});
export type SousEtat = z.infer<typeof SousEtatSchema>;

export const DiscussionSchema = z.object({
    "idDiscussion": z.string(),
    "typePosition": TypePositionSchema,
});
export type Discussion = z.infer<typeof DiscussionSchema>;

export const IdentificationSchema = z.object({
    "numeroLong": z.string(),
    "numeroOrdreDepot": z.string(),
    "prefixeOrganeExamen": PrefixeOrganeExamenSchema,
    "numeroRect": z.string(),
});
export type Identification = z.infer<typeof IdentificationSchema>;

export const LoiReferenceSchema = z.object({
    "codeLoi": z.union([z.null(), z.string()]),
    "divisionCodeLoi": z.union([z.null(), z.string()]),
});
export type LoiReference = z.infer<typeof LoiReferenceSchema>;

export const AlineaSchema = z.object({
    "avant_A_Apres": z.union([AlineaAvantAApresSchema, z.null()]),
    "numero": z.string(),
    "alineaDesignation": z.string(),
});
export type Alinea = z.infer<typeof AlineaSchema>;

export const DivisionSchema = z.object({
    "titre": z.string(),
    "articleDesignationCourte": z.string(),
    "articleDesignation": z.string(),
    "type": DivisionTypeSchema,
    "avant_A_Apres": DivisionAvantAApresSchema,
    "divisionRattachee": z.union([DivisionRattacheeSchema, z.null()]),
    "articleAdditionnel": z.string(),
    "chapitreAdditionnel": z.string(),
    "urlDivisionTexteVise": z.union([z.null(), z.string()]),
});
export type Division = z.infer<typeof DivisionSchema>;

export const MissionViseeSchema = z.object({
    "codeEtat": CodeEtatSchema,
    "codeMissionMinefi": CodeMissionMinefiSchema,
    "libelleMission": z.string(),
    "missionRef": z.string(),
});
export type MissionVisee = z.infer<typeof MissionViseeSchema>;

export const ContenuSchema = z.object({
    "documentURI": z.string(),
});
export type Contenu = z.infer<typeof ContenuSchema>;

export const StatutRepresentationSchema = z.object({
    "verbatim": z.string(),
    "canonique": z.string(),
    "officielle": z.string(),
    "transcription": z.string(),
    "enregistrement": z.string(),
});
export type StatutRepresentation = z.infer<typeof StatutRepresentationSchema>;

export const TypeMimeSchema = z.object({
    "type": TypeMimeTypeSchema,
    "subType": NomSchema,
});
export type TypeMime = z.infer<typeof TypeMimeSchema>;

export const AuteurSchema = z.object({
    "typeAuteur": TypeAuteurSchema,
    "gouvernementRef": z.union([GouvernementRefSchema, z.null()]),
    "acteurRef": z.union([z.array(ActeurRefSchema), z.null()]),
    "groupePolitiqueRef": z.union([GroupePolitiqueRefSchema, z.null()]),
    "auteurRapporteurOrganeRef": z.union([AuteurRapporteurOrganeRefSchema, z.null()]),
});
export type Auteur = z.infer<typeof AuteurSchema>;

export const CosignatairesSchema = z.object({
    "acteurRef": z.array(ActeurRefSchema),
});
export type Cosignataires = z.infer<typeof CosignatairesSchema>;

export const PurpleLignesCreditsSchema = z.object({
    "ligneCredit": PurpleLigneCreditSchema,
});
export type PurpleLignesCredits = z.infer<typeof PurpleLignesCreditsSchema>;

export const FluffyLignesCreditsSchema = z.object({
    "ligneCredit": FluffyLigneCreditSchema,
});
export type FluffyLignesCredits = z.infer<typeof FluffyLignesCreditsSchema>;

export const EtatDesTraitementsSchema = z.object({
    "etat": EtatSchema,
    "sousEtat": z.union([SousEtatSchema, z.null()]),
});
export type EtatDesTraitements = z.infer<typeof EtatDesTraitementsSchema>;

export const AmendementStandardSchema = z.object({
    "alinea": z.union([AlineaSchema, z.null()]),
});
export type AmendementStandard = z.infer<typeof AmendementStandardSchema>;

export const RepresentationSchema = z.object({
    "nom": NomSchema,
    "typeMime": TypeMimeSchema,
    "statutRepresentation": StatutRepresentationSchema,
    "repSource": z.null(),
    "offset": z.null(),
    "contenu": ContenuSchema,
    "dateDispoRepresentation": z.null(),
});
export type Representation = z.infer<typeof RepresentationSchema>;

export const SignatairesSchema = z.object({
    "auteur": AuteurSchema,
    "cosignataires": z.union([CosignatairesSchema, z.null()]),
    "suffixe": z.union([z.null(), z.string()]),
    "libelle": z.string(),
});
export type Signataires = z.infer<typeof SignatairesSchema>;

export const PurpleProgrammeSchema = z.object({
    "libelle": z.string(),
    "programmeRef": z.string(),
    "autorisationEngagement": z.string(),
    "creditPaiement": z.string(),
    "action": ActionSchema,
    "lignesCredits": z.union([PurpleLignesCreditsSchema, z.null()]),
});
export type PurpleProgramme = z.infer<typeof PurpleProgrammeSchema>;

export const FluffyProgrammeSchema = z.object({
    "libelle": z.string(),
    "programmeRef": z.string(),
    "autorisationEngagementSupplementaire": z.string(),
    "creditPaiementSupplementaire": z.string(),
    "autorisationEngagementAnnule": z.string(),
    "creditPaiementAnnule": z.string(),
    "action": ActionSchema,
    "lignesCredits": z.union([FluffyLignesCreditsSchema, z.null()]),
});
export type FluffyProgramme = z.infer<typeof FluffyProgrammeSchema>;

export const CycleDeVieSchema = z.object({
    "dateDepot": z.string(),
    "datePublication": z.union([z.null(), z.string()]),
    "soumisArticle40": z.string(),
    "etatDesTraitements": EtatDesTraitementsSchema,
    "dateSort": z.union([z.coerce.date(), z.null()]),
    "sort": z.union([SortSchema, z.null()]),
});
export type CycleDeVie = z.infer<typeof CycleDeVieSchema>;

export const PointeurFragmentTexteSchema = z.object({
    "partieAmendableRef": z.null(),
    "division": z.array(DivisionSchema),
    "amendementStandard": AmendementStandardSchema.optional(),
    "missionVisee": MissionViseeSchema.optional(),
});
export type PointeurFragmentTexte = z.infer<typeof PointeurFragmentTexteSchema>;

export const RepresentationsSchema = z.object({
    "representation": z.array(RepresentationSchema),
});
export type Representations = z.infer<typeof RepresentationsSchema>;

export const DispositifAmdtCreditPlfListeProgrammesSchema = z.object({
    "programme": z.array(PurpleProgrammeSchema),
});
export type DispositifAmdtCreditPlfListeProgrammes = z.infer<typeof DispositifAmdtCreditPlfListeProgrammesSchema>;

export const DispositifAmdtCreditPlfrListeProgrammesSchema = z.object({
    "programme": z.array(FluffyProgrammeSchema),
});
export type DispositifAmdtCreditPlfrListeProgrammes = z.infer<typeof DispositifAmdtCreditPlfrListeProgrammesSchema>;

export const DispositifAmdtCreditPlfSchema = z.object({
    "listeProgrammes": DispositifAmdtCreditPlfListeProgrammesSchema,
    "soldeAE": z.string(),
    "soldeCP": z.string(),
    "cpEgalAe": z.string(),
});
export type DispositifAmdtCreditPlf = z.infer<typeof DispositifAmdtCreditPlfSchema>;

export const DispositifAmdtCreditPlfrSchema = z.object({
    "listeProgrammes": DispositifAmdtCreditPlfrListeProgrammesSchema,
    "totalAE": TotalSchema,
    "totalCP": TotalSchema,
    "cpEgalAe": z.string(),
});
export type DispositifAmdtCreditPlfr = z.infer<typeof DispositifAmdtCreditPlfrSchema>;

export const ContenuAuteurSchema = z.object({
    "dispositif": z.string().optional(),
    "avantAppel": z.null(),
    "exposeSommaire": z.string(),
    "annexeExposeSommaire": z.null(),
    "dispositifAmdtCreditPLF": DispositifAmdtCreditPlfSchema.optional(),
    "dispositifAmdtCreditPLFR": DispositifAmdtCreditPlfrSchema.optional(),
});
export type ContenuAuteur = z.infer<typeof ContenuAuteurSchema>;

export const CorpsSchema = z.object({
    "cartoucheInformatif": z.union([z.null(), z.string()]),
    "contenuAuteur": z.union([ContenuAuteurSchema, z.null()]),
});
export type Corps = z.infer<typeof CorpsSchema>;

export const AmendementClassSchema = z.object({
    "@xmlns": z.string(),
    "uid": z.string(),
    "chronotag": z.string(),
    "legislature": z.string(),
    "identification": IdentificationSchema,
    "examenRef": z.string(),
    "texteLegislatifRef": z.string(),
    "triAmendement": z.string(),
    "cardinaliteAmdtMultiples": z.string(),
    "amendementParentRef": z.union([z.null(), z.string()]),
    "signataires": SignatairesSchema,
    "pointeurFragmentTexte": PointeurFragmentTexteSchema,
    "corps": CorpsSchema,
    "cycleDeVie": CycleDeVieSchema,
    "representations": RepresentationsSchema,
    "seanceDiscussionRef": z.union([z.null(), z.string()]),
    "article99": z.string(),
    "loiReference": z.union([LoiReferenceSchema, z.null()]),
    "discussionCommune": z.union([DiscussionSchema, z.null()]),
    "discussionIdentique": z.union([DiscussionSchema, z.null()]),
    "accordGouvernementDepotHorsDelai": AccordGouvernementDepotHorsDelaiSchema,
});
export type AmendementClass = z.infer<typeof AmendementClassSchema>;

export const AmendementSchema = z.object({
    "amendement": AmendementClassSchema,
});
export type Amendement = z.infer<typeof AmendementSchema>;
