import * as z from "zod";


export const PurpleCodeActeSchema = z.enum([
    "AN1-COM-AVIS-NOMIN",
    "AN1-COM-AVIS-RAPPORT",
    "AN1-COM-AVIS-REUNION",
    "AN1-COM-AVIS-SAISIE",
    "AN1-COM-FOND-NOMIN",
    "AN1-COM-FOND-RAPPORT",
    "AN1-COM-FOND-REUNION",
    "AN1-COM-FOND-SAISIE",
    "SN1-COM-AVIS-NOMIN",
    "SN1-COM-AVIS-RAPPORT",
    "SN1-COM-AVIS-SAISIE",
    "SN1-COM-FOND-NOMIN",
    "SN1-COM-FOND-RAPPORT",
    "SN1-COM-FOND-SAISIE",
]);
export type PurpleCodeActe = z.infer<typeof PurpleCodeActeSchema>;


export const PurpleLibelleCourtSchema = z.enum([
    "Décision",
    "Dépôt de rapport",
    "Nomination de rapporteur",
    "Nomination de rapporteur budgétaire",
    "Renvoi en commission au fond",
    "Renvoi préalable",
    "Réunion de commission",
    "Saisine pour avis d'une commission",
]);
export type PurpleLibelleCourt = z.infer<typeof PurpleLibelleCourtSchema>;


export const EtudePlfOrganeRefSchema = z.string();
export type EtudePlfOrganeRef = z.infer<typeof EtudePlfOrganeRefSchema>;


export const TypeRapporteurSchema = z.enum([
    "rapporteur",
    "rapporteur général",
    "rapporteur pour avis",
    "rapporteur spécial",
]);
export type TypeRapporteur = z.infer<typeof TypeRapporteurSchema>;


export const TentacledXsiTypeSchema = z.enum([
    "Decision_Type",
    "DepotRapport_Type",
    "DiscussionCommission_Type",
    "NominRapporteurs_Type",
    "RenvoiPrealable_Type",
    "SaisieComAvis_Type",
    "SaisieComFond_Type",
]);
export type TentacledXsiType = z.infer<typeof TentacledXsiTypeSchema>;


export const FluffyLibelleCourtSchema = z.enum([
    "Décision sur une motion de censure",
    "Renvoi en commission au fond",
    "Saisine pour avis d'une commission",
]);
export type FluffyLibelleCourt = z.infer<typeof FluffyLibelleCourtSchema>;


export const StickyXsiTypeSchema = z.enum([
    "DecisionMotionCensure_Type",
    "SaisieComAvis_Type",
    "SaisieComFond_Type",
]);
export type StickyXsiType = z.infer<typeof StickyXsiTypeSchema>;


export const FluffyCodeActeSchema = z.string();
export type FluffyCodeActe = z.infer<typeof FluffyCodeActeSchema>;


export const TentacledLibelleCourtSchema = z.enum([
    "Discussion en séance publique",
    "Décision",
    "Dépôt du rapport d'une CMP",
    "Motion de censure",
    "Motion de procédure",
    "Nomination de rapporteur",
    "Renvoi préalable à la CAE",
    "Travaux d'une commission saisie pour avis",
    "Travaux de la commission saisie au fond",
]);
export type TentacledLibelleCourt = z.infer<typeof TentacledLibelleCourtSchema>;


export const PurpleFamCodeSchema = z.enum([
    "TSORTFnull",
    "TSORTF01",
    "TSORTF02",
    "TSORTF03",
    "TSORTF05",
    "TSORTF06",
    "TSORTF07",
    "TSORTF18",
    "TSORTF24",
    "TSORTMOT01",
]);
export type PurpleFamCode = z.infer<typeof PurpleFamCodeSchema>;


export const TypeTexteSchema = z.enum([
    "BTA",
    "TAP",
]);
export type TypeTexte = z.infer<typeof TypeTexteSchema>;


export const PurpleXsiTypeSchema = z.enum([
    "DecisionMotionCensure_Type",
    "Decision_Type",
    "DepotMotionCensure_Type",
    "DepotRapport_Type",
    "DiscussionSeancePublique_Type",
    "Etape_Type",
    "MotionProcedure_Type",
    "NominRapporteurs_Type",
]);
export type PurpleXsiType = z.infer<typeof PurpleXsiTypeSchema>;


export const TentacledCodeActeSchema = z.string();
export type TentacledCodeActe = z.infer<typeof TentacledCodeActeSchema>;


export const DecisionFamCodeSchema = z.enum([
    "TSORTMOT02",
]);
export type DecisionFamCode = z.infer<typeof DecisionFamCodeSchema>;


export const DecisionLibelleSchema = z.enum([
    "Motion rejetée",
]);
export type DecisionLibelle = z.infer<typeof DecisionLibelleSchema>;


export const StickyCodeActeSchema = z.string();
export type StickyCodeActe = z.infer<typeof StickyCodeActeSchema>;


export const CasSaisineFamCodeSchema = z.enum([
    "TSCCONT02",
    "TSCCONT05",
    "TSCCONT06",
    "TSCCONT07",
]);
export type CasSaisineFamCode = z.infer<typeof CasSaisineFamCodeSchema>;


export const CasSaisineLibelleSchema = z.enum([
    "De droit (article 61 alinéa 1 de la Constitution)",
    "Premier Ministre",
    "Soixante députés au moins",
    "Soixante sénateurs au moins",
]);
export type CasSaisineLibelle = z.infer<typeof CasSaisineLibelleSchema>;


export const IndigoCodeActeSchema = z.string();
export type IndigoCodeActe = z.infer<typeof IndigoCodeActeSchema>;


export const ActeurRefSchema = z.enum([
    "PA368",
    "PA410",
    "PA643210",
    "PA717161",
    "PA722190",
    "PA773441",
]);
export type ActeurRef = z.infer<typeof ActeurRefSchema>;


export const MandatRefSchema = z.enum([
    "PM773491",
    "PM791583",
    "PM833697",
    "PM847741",
    "PM855580",
    "PM873637",
]);
export type MandatRef = z.infer<typeof MandatRefSchema>;


export const MotifSchema = z.enum([
    "En application de l'article 61§2 de la Constitution",
]);
export type Motif = z.infer<typeof MotifSchema>;


export const ProvenanceSchema = z.string();
export type Provenance = z.infer<typeof ProvenanceSchema>;


export const FluffyFamCodeSchema = z.enum([
    "TCCMP01",
    "TCCMP02",
    "TCD01",
    "TCD02",
    "TCD03",
]);
export type FluffyFamCode = z.infer<typeof FluffyFamCodeSchema>;


export const PurpleLibelleSchema = z.enum([
    "Accord",
    "Conforme",
    "Conforme avec réserve",
    "Désaccord",
    "Partiellement conforme",
]);
export type PurpleLibelle = z.infer<typeof PurpleLibelleSchema>;


export const FluffyXsiTypeSchema = z.enum([
    "ConclusionEtapeCC_Type",
    "Decision_Type",
    "DeclarationGouvernement_Type",
    "DepotAccordInternational_Type",
    "DepotAvisConseilEtat_Type",
    "DepotInitiativeNavette_Type",
    "DepotInitiative_Type",
    "DepotLettreRectificative_Type",
    "DepotMotionCensure_Type",
    "Etape_Type",
    "EtudeImpact_Type",
    "ProcedureAccelere_Type",
    "RenvoiCMP_Type",
    "RetraitInitiative_Type",
    "SaisineConseilConstit_Type",
]);
export type FluffyXsiType = z.infer<typeof FluffyXsiTypeSchema>;


export const IndecentCodeActeSchema = z.enum([
    "AN-APPLI-RAPPORT",
    "CC-SAISIE-AN",
    "CC-SAISIE-DROIT",
    "PROM-PUB",
]);
export type IndecentCodeActe = z.infer<typeof IndecentCodeActeSchema>;


export const TypeJoSchema = z.enum([
    "JO_LOI_DECRET",
]);
export type TypeJo = z.infer<typeof TypeJoSchema>;


export const StickyLibelleCourtSchema = z.enum([
    "Promulgation d'une loi",
    "Rapport sur l'application des lois",
    "Saisine du conseil constitutionnel",
]);
export type StickyLibelleCourt = z.infer<typeof StickyLibelleCourtSchema>;


export const PurpleOrganeRefSchema = z.enum([
    "PO419604",
    "PO420120",
    "PO59046",
    "PO717136",
    "PO76034",
    "PO838901",
]);
export type PurpleOrganeRef = z.infer<typeof PurpleOrganeRefSchema>;


export const IndigoXsiTypeSchema = z.enum([
    "DepotRapport_Type",
    "Promulgation_Type",
    "SaisineConseilConstit_Type",
]);
export type IndigoXsiType = z.infer<typeof IndigoXsiTypeSchema>;


export const HilariousCodeActeSchema = z.enum([
    "AN1",
    "AN2",
    "AN-APPLI",
    "ANLDEF",
    "ANLUNI",
    "ANNLEC",
    "CC",
    "CMP",
    "PROM",
    "SN1",
    "SN2",
    "SNNLEC",
]);
export type HilariousCodeActe = z.infer<typeof HilariousCodeActeSchema>;


export const IndigoLibelleCourtSchema = z.enum([
    "Commission Mixte Paritaire",
    "Conseil constitutionnel",
    "Lecture définitive",
    "Mise en application de la loi",
    "Nouvelle lecture",
    "Promulgation de la loi",
    "1ère lecture",
    "2ème lecture",
]);
export type IndigoLibelleCourt = z.infer<typeof IndigoLibelleCourtSchema>;


export const PurpleNomCanoniqueSchema = z.enum([
    "Commission Mixte Paritaire",
    "Conseil constitutionnel",
    "deuxième lecture",
    "Lecture définitive",
    "Lecture unique",
    "Mise en application de la loi",
    "Nouvelle Lecture",
    "Promulgation de la loi",
    "1ère lecture (1ère assemblée saisie)",
    "1ère lecture (2ème assemblée saisie)",
]);
export type PurpleNomCanonique = z.infer<typeof PurpleNomCanoniqueSchema>;


export const AmbitiousCodeActeSchema = z.string();
export type AmbitiousCodeActe = z.infer<typeof AmbitiousCodeActeSchema>;


export const CunningCodeActeSchema = z.enum([
    "AN1-COM-AVIS",
    "AN1-COM-FOND",
    "AN1-DEBATS-DEC",
    "AN1-DEBATS-SEANCE",
    "AN21-DEBATS-SEANCE",
    "AN21-MOTION",
    "AN21-MOTION-VOTE",
    "ANLUNI-COM-CAE",
    "ANLUNI-COM-FOND",
    "ANLUNI-DEBATS-DEC",
    "ANLUNI-DEBATS-SEANCE",
    "SN1-COM-FOND",
]);
export type CunningCodeActe = z.infer<typeof CunningCodeActeSchema>;


export const FluffyLibelleSchema = z.enum([
    "adoptée",
    "rejetée",
]);
export type FluffyLibelle = z.infer<typeof FluffyLibelleSchema>;


export const IndecentLibelleCourtSchema = z.enum([
    "Décision sur une motion de censure",
    "Renvoi en commission au fond",
    "Renvoi préalable",
]);
export type IndecentLibelleCourt = z.infer<typeof IndecentLibelleCourtSchema>;


export const IndecentXsiTypeSchema = z.enum([
    "DecisionMotionCensure_Type",
    "RenvoiPrealable_Type",
    "SaisieComFond_Type",
]);
export type IndecentXsiType = z.infer<typeof IndecentXsiTypeSchema>;


export const HilariousLibelleCourtSchema = z.enum([
    "Discussion en séance publique",
    "Décision",
    "Décision sur une motion de censure",
    "Motion de censure",
    "Renvoi préalable à la CAE",
    "Travaux de la commission saisie au fond",
]);
export type HilariousLibelleCourt = z.infer<typeof HilariousLibelleCourtSchema>;


export const TentacledFamCodeSchema = z.enum([
    "TSORTF19",
]);
export type TentacledFamCode = z.infer<typeof TentacledFamCodeSchema>;


export const MagentaCodeActeSchema = z.string();
export type MagentaCodeActe = z.infer<typeof MagentaCodeActeSchema>;


export const FluffyOrganeRefSchema = z.enum([
    "PO78718",
    "PO838901",
    "PO847639",
    "PO873634",
]);
export type FluffyOrganeRef = z.infer<typeof FluffyOrganeRefSchema>;


export const FriskyCodeActeSchema = z.enum([
    "AN20-COMENQ-CREA",
    "AN20-COMENQ-NOMIN",
    "AN20-COMENQ-RAPPORT",
    "AN20-MISINF-CREA",
    "AN20-MISINF-NOMIN",
    "AN20-MISINF-RAPPORT",
]);
export type FriskyCodeActe = z.infer<typeof FriskyCodeActeSchema>;


export const UidSchema = z.string();
export type Uid = z.infer<typeof UidSchema>;


export const AmbitiousLibelleCourtSchema = z.enum([
    "Création d'une commission d'enquête",
    "Création d'une mission d'information",
    "Dépôt de rapport",
    "Nomination de rapporteur",
]);
export type AmbitiousLibelleCourt = z.infer<typeof AmbitiousLibelleCourtSchema>;


export const AmbitiousXsiTypeSchema = z.enum([
    "CreationOrganeTemporaire_Type",
    "DepotRapport_Type",
    "NominRapporteurs_Type",
]);
export type AmbitiousXsiType = z.infer<typeof AmbitiousXsiTypeSchema>;


export const MischievousCodeActeSchema = z.enum([
    "AN1-DEPOT",
    "AN20-COMENQ",
    "AN20-MISINF",
    "AN20-RAPPORT",
    "AN21-APAN",
    "ANLUNI-DEPOT",
    "SN1-DEPOT",
]);
export type MischievousCodeActe = z.infer<typeof MischievousCodeActeSchema>;


export const CunningLibelleCourtSchema = z.enum([
    "Allocution du Président de l'Assemblée nationale",
    "Commission d'enquête",
    "Dépôt de rapport",
    "Mission d'information",
    "1er dépôt d'une initiative.",
]);
export type CunningLibelleCourt = z.infer<typeof CunningLibelleCourtSchema>;


export const HilariousXsiTypeSchema = z.enum([
    "DepotInitiative_Type",
    "DepotRapport_Type",
    "Etape_Type",
]);
export type HilariousXsiType = z.infer<typeof HilariousXsiTypeSchema>;


export const BraggadociousCodeActeSchema = z.enum([
    "AN1",
    "AN20",
    "AN21",
    "ANLUNI",
    "SN1",
]);
export type BraggadociousCodeActe = z.infer<typeof BraggadociousCodeActeSchema>;


export const MagentaLibelleCourtSchema = z.enum([
    "Débat",
    "1ère lecture",
]);
export type MagentaLibelleCourt = z.infer<typeof MagentaLibelleCourtSchema>;


export const FluffyNomCanoniqueSchema = z.enum([
    "Débat",
    "Lecture unique",
    "1ère lecture (1ère assemblée saisie)",
    "Travaux",
]);
export type FluffyNomCanonique = z.infer<typeof FluffyNomCanoniqueSchema>;


export const TypeBudgetSchema = z.enum([
    "Budget annexe",
    "Budget général",
    "Compte de concours financier",
    "Compte spécial",
    "Première partie",
]);
export type TypeBudget = z.infer<typeof TypeBudgetSchema>;


export const MissionTypeMissionSchema = z.enum([
    "mission secondaire",
    "partie de mission",
]);
export type MissionTypeMission = z.infer<typeof MissionTypeMissionSchema>;


export const MissionMinefiTypeMissionSchema = z.enum([
    "mission principale",
]);
export type MissionMinefiTypeMission = z.infer<typeof MissionMinefiTypeMissionSchema>;


export const DossierParlementaireXsiTypeSchema = z.enum([
    "DossierCommissionEnquete_Type",
    "DossierIniativeExecutif_Type",
    "DossierLegislatif_Type",
    "DossierMissionControle_Type",
    "DossierMissionInformation_Type",
    "DossierResolutionAN",
]);
export type DossierParlementaireXsiType = z.infer<typeof DossierParlementaireXsiTypeSchema>;


export const EncodingSchema = z.enum([
    "UTF-8",
]);
export type Encoding = z.infer<typeof EncodingSchema>;

export const PurpleLibelleActeSchema = z.object({
    "nomCanonique": PurpleLibelleCourtSchema,
    "libelleCourt": PurpleLibelleCourtSchema,
});
export type PurpleLibelleActe = z.infer<typeof PurpleLibelleActeSchema>;

export const PurpleRapporteurSchema = z.object({
    "acteurRef": z.array(z.string()),
    "typeRapporteur": TypeRapporteurSchema,
    "etudePLFRef": z.string().optional(),
});
export type PurpleRapporteur = z.infer<typeof PurpleRapporteurSchema>;

export const IonSchema = z.object({
    "fam_code": z.string(),
    "libelle": z.string(),
});
export type Ion = z.infer<typeof IonSchema>;

export const FluffyLibelleActeSchema = z.object({
    "nomCanonique": FluffyLibelleCourtSchema,
    "libelleCourt": FluffyLibelleCourtSchema,
});
export type FluffyLibelleActe = z.infer<typeof FluffyLibelleActeSchema>;

export const VoteRefsSchema = z.object({
    "voteRef": z.string(),
});
export type VoteRefs = z.infer<typeof VoteRefsSchema>;

export const TentacledLibelleActeSchema = z.object({
    "nomCanonique": TentacledLibelleCourtSchema,
    "libelleCourt": TentacledLibelleCourtSchema,
});
export type TentacledLibelleActe = z.infer<typeof TentacledLibelleActeSchema>;

export const RapporteursRapporteurClassSchema = z.object({
    "acteurRef": z.array(z.string()),
    "typeRapporteur": TypeRapporteurSchema,
});
export type RapporteursRapporteurClass = z.infer<typeof RapporteursRapporteurClassSchema>;

export const PurpleStatutConclusionSchema = z.object({
    "fam_code": PurpleFamCodeSchema,
    "libelle": z.string(),
});
export type PurpleStatutConclusion = z.infer<typeof PurpleStatutConclusionSchema>;

export const TexteAssocieElementSchema = z.object({
    "typeTexte": TypeTexteSchema,
    "refTexteAssocie": z.string(),
});
export type TexteAssocieElement = z.infer<typeof TexteAssocieElementSchema>;

export const TentacledRapporteursSchema = z.object({
    "rapporteur": z.union([z.array(RapporteursRapporteurClassSchema), RapporteursRapporteurClassSchema]),
});
export type TentacledRapporteurs = z.infer<typeof TentacledRapporteursSchema>;

export const DecisionSchema = z.object({
    "fam_code": DecisionFamCodeSchema,
    "libelle": DecisionLibelleSchema,
});
export type Decision = z.infer<typeof DecisionSchema>;

export const FluffyStatutConclusionSchema = z.object({
    "fam_code": PurpleFamCodeSchema,
    "libelle": z.string().optional(),
});
export type FluffyStatutConclusion = z.infer<typeof FluffyStatutConclusionSchema>;

export const FluffyTextesAssociesSchema = z.object({
    "texteAssocie": z.union([z.array(TexteAssocieElementSchema), TexteAssocieElementSchema]),
});
export type FluffyTextesAssocies = z.infer<typeof FluffyTextesAssociesSchema>;

export const CasSaisineSchema = z.object({
    "fam_code": CasSaisineFamCodeSchema,
    "libelle": CasSaisineLibelleSchema,
});
export type CasSaisine = z.infer<typeof CasSaisineSchema>;

export const PurpleContributionInternauteSchema = z.object({
    "dateOuverture": z.string(),
    "dateFermeture": z.string(),
});
export type PurpleContributionInternaute = z.infer<typeof PurpleContributionInternauteSchema>;

export const ActeursActeurClassSchema = z.object({
    "acteurRef": z.array(ActeurRefSchema),
    "mandatRef": MandatRefSchema,
});
export type ActeursActeurClass = z.infer<typeof ActeursActeurClassSchema>;

export const InitiateursInitiateursSchema = z.object({
    "acteurRef": z.array(ActeurRefSchema),
});
export type InitiateursInitiateurs = z.infer<typeof InitiateursInitiateursSchema>;

export const StickyLibelleActeSchema = z.object({
    "nomCanonique": z.string(),
    "libelleCourt": z.string(),
});
export type StickyLibelleActe = z.infer<typeof StickyLibelleActeSchema>;

export const TentacledStatutConclusionSchema = z.object({
    "fam_code": FluffyFamCodeSchema,
    "libelle": PurpleLibelleSchema,
});
export type TentacledStatutConclusion = z.infer<typeof TentacledStatutConclusionSchema>;

export const InfoJoSchema = z.object({
    "typeJO": TypeJoSchema,
    "dateJO": z.string(),
    "pageJO": z.null(),
    "numJO": z.number(),
    "urlLegifrance": z.string(),
    "referenceNOR": z.string(),
});
export type InfoJo = z.infer<typeof InfoJoSchema>;

export const IndigoLibelleActeSchema = z.object({
    "nomCanonique": StickyLibelleCourtSchema,
    "libelleCourt": StickyLibelleCourtSchema,
});
export type IndigoLibelleActe = z.infer<typeof IndigoLibelleActeSchema>;

export const IndecentLibelleActeSchema = z.object({
    "nomCanonique": PurpleNomCanoniqueSchema,
    "libelleCourt": IndigoLibelleCourtSchema.optional(),
});
export type IndecentLibelleActe = z.infer<typeof IndecentLibelleActeSchema>;

export const StickyRapporteursSchema = z.object({
    "rapporteur": z.union([z.array(RapporteursRapporteurClassSchema), RapporteursRapporteurClassSchema]),
});
export type StickyRapporteurs = z.infer<typeof StickyRapporteursSchema>;

export const ActeLegislatif1Schema = z.object({
    "uid": z.string(),
    "codeActe": TentacledCodeActeSchema,
    "libelleActe": FluffyLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.coerce.date(),
    "actesLegislatifs": z.null(),
    "@_xsi:type": StickyXsiTypeSchema,
    "voteRefs": VoteRefsSchema.optional(),
    "decision": IonSchema.optional(),
    "odSeancejRef": z.null().optional(),
});
export type ActeLegislatif1 = z.infer<typeof ActeLegislatif1Schema>;

export const StickyStatutConclusionSchema = z.object({
    "fam_code": PurpleFamCodeSchema,
    "libelle": FluffyLibelleSchema,
});
export type StickyStatutConclusion = z.infer<typeof StickyStatutConclusionSchema>;

export const TentacledTextesAssociesSchema = z.object({
    "texteAssocie": z.union([z.array(TexteAssocieElementSchema), TexteAssocieElementSchema]),
});
export type TentacledTextesAssocies = z.infer<typeof TentacledTextesAssociesSchema>;

export const IndigoRapporteursSchema = z.object({
    "rapporteur": z.union([z.array(RapporteursRapporteurClassSchema), RapporteursRapporteurClassSchema]),
});
export type IndigoRapporteurs = z.infer<typeof IndigoRapporteursSchema>;

export const HilariousLibelleActeSchema = z.object({
    "nomCanonique": IndecentLibelleCourtSchema,
    "libelleCourt": IndecentLibelleCourtSchema,
});
export type HilariousLibelleActe = z.infer<typeof HilariousLibelleActeSchema>;

export const AmbitiousLibelleActeSchema = z.object({
    "nomCanonique": HilariousLibelleCourtSchema,
    "libelleCourt": HilariousLibelleCourtSchema,
});
export type AmbitiousLibelleActe = z.infer<typeof AmbitiousLibelleActeSchema>;

export const IndigoStatutConclusionSchema = z.object({
    "fam_code": TentacledFamCodeSchema,
    "libelle": z.string(),
});
export type IndigoStatutConclusion = z.infer<typeof IndigoStatutConclusionSchema>;

export const StickyTextesAssociesSchema = z.object({
    "texteAssocie": TexteAssocieElementSchema,
});
export type StickyTextesAssocies = z.infer<typeof StickyTextesAssociesSchema>;

export const FluffyContributionInternauteSchema = z.object({
    "dateOuverture": z.string(),
    "dateFermeture": z.union([z.null(), z.string()]),
});
export type FluffyContributionInternaute = z.infer<typeof FluffyContributionInternauteSchema>;

export const ActeLegislatifInitiateursClassSchema = z.object({
    "organeRef": UidSchema,
});
export type ActeLegislatifInitiateursClass = z.infer<typeof ActeLegislatifInitiateursClassSchema>;

export const CunningLibelleActeSchema = z.object({
    "nomCanonique": AmbitiousLibelleCourtSchema,
    "libelleCourt": AmbitiousLibelleCourtSchema,
});
export type CunningLibelleActe = z.infer<typeof CunningLibelleActeSchema>;

export const IndecentRapporteursSchema = z.object({
    "rapporteur": z.union([z.array(RapporteursRapporteurClassSchema), RapporteursRapporteurClassSchema]),
});
export type IndecentRapporteurs = z.infer<typeof IndecentRapporteursSchema>;

export const ActeLegislatif7Schema = z.object({
    "uid": z.string(),
    "codeActe": FriskyCodeActeSchema,
    "libelleActe": CunningLibelleActeSchema,
    "organeRef": UidSchema,
    "dateActe": z.coerce.date(),
    "actesLegislatifs": z.null(),
    "initiateurs": ActeLegislatifInitiateursClassSchema,
    "@_xsi:type": AmbitiousXsiTypeSchema,
});
export type ActeLegislatif7 = z.infer<typeof ActeLegislatif7Schema>;

export const MagentaLibelleActeSchema = z.object({
    "nomCanonique": CunningLibelleCourtSchema,
    "libelleCourt": CunningLibelleCourtSchema,
});
export type MagentaLibelleActe = z.infer<typeof MagentaLibelleActeSchema>;

export const FriskyLibelleActeSchema = z.object({
    "nomCanonique": FluffyNomCanoniqueSchema,
    "libelleCourt": MagentaLibelleCourtSchema.optional(),
});
export type FriskyLibelleActe = z.infer<typeof FriskyLibelleActeSchema>;

export const FusionDossierClassSchema = z.object({
    "cause": z.string(),
    "dossierAbsorbantRef": z.string(),
});
export type FusionDossierClass = z.infer<typeof FusionDossierClassSchema>;

export const ThemeSchema = z.object({
    "libelleTheme": z.string(),
});
export type Theme = z.infer<typeof ThemeSchema>;

export const ActeurElementSchema = z.object({
    "acteurRef": z.array(z.string()),
    "mandatRef": z.string(),
});
export type ActeurElement = z.infer<typeof ActeurElementSchema>;

export const OrganeRefClassSchema = z.object({
    "uid": UidSchema,
});
export type OrganeRefClass = z.infer<typeof OrganeRefClassSchema>;

export const MissionElementSchema = z.object({
    "typeMission": MissionTypeMissionSchema,
    "codeMission": z.string(),
    "libelleLong": z.string(),
    "libelleCourt": z.string(),
    "typeBudget": TypeBudgetSchema,
});
export type MissionElement = z.infer<typeof MissionElementSchema>;

export const ProcedureParlementaireSchema = z.object({
    "code": z.number(),
    "libelle": z.string(),
});
export type ProcedureParlementaire = z.infer<typeof ProcedureParlementaireSchema>;

export const TitreDossierSchema = z.object({
    "titre": z.string(),
    "titreChemin": z.union([z.number(), z.null(), z.string()]),
    "senatChemin": z.union([z.null(), z.string()]),
});
export type TitreDossier = z.infer<typeof TitreDossierSchema>;

export const XmlSchema = z.object({
    "@_version": z.string(),
    "@_encoding": EncodingSchema,
});
export type Xml = z.infer<typeof XmlSchema>;

export const PurpleRapporteursSchema = z.object({
    "rapporteur": z.union([z.array(PurpleRapporteurSchema), PurpleRapporteurSchema]),
});
export type PurpleRapporteurs = z.infer<typeof PurpleRapporteursSchema>;

export const IndigoActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": z.string(),
    "libelleActe": FluffyLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.coerce.date(),
    "actesLegislatifs": z.null(),
    "@_xsi:type": StickyXsiTypeSchema,
    "voteRefs": VoteRefsSchema.optional(),
    "decision": IonSchema.optional(),
    "odSeancejRef": z.null().optional(),
});
export type IndigoActeLegislatif = z.infer<typeof IndigoActeLegislatifSchema>;

export const FluffyRapporteursSchema = z.object({
    "rapporteur": z.array(RapporteursRapporteurClassSchema),
});
export type FluffyRapporteurs = z.infer<typeof FluffyRapporteursSchema>;

export const PurpleTextesAssociesSchema = z.object({
    "texteAssocie": z.union([z.array(TexteAssocieElementSchema), TexteAssocieElementSchema]),
});
export type PurpleTextesAssocies = z.infer<typeof PurpleTextesAssociesSchema>;

export const HilariousActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": TentacledCodeActeSchema,
    "libelleActe": PurpleLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.union([z.coerce.date(), z.null()]),
    "actesLegislatifs": z.null(),
    "@_xsi:type": TentacledXsiTypeSchema,
    "rapporteurs": TentacledRapporteursSchema.optional(),
    "reunion": z.null().optional(),
    "reunionRef": z.union([z.null(), z.string()]).optional(),
    "odjRef": z.union([z.null(), z.string()]).optional(),
    "texteAssocie": z.string().optional(),
    "texteAdopte": z.union([z.null(), z.string()]).optional(),
});
export type HilariousActeLegislatif = z.infer<typeof HilariousActeLegislatifSchema>;

export const AmbitiousActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": TentacledCodeActeSchema,
    "libelleActe": FluffyLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.coerce.date(),
    "actesLegislatifs": z.null(),
    "@_xsi:type": StickyXsiTypeSchema,
    "voteRefs": VoteRefsSchema.optional(),
    "decision": DecisionSchema.optional(),
    "odSeancejRef": z.null().optional(),
});
export type AmbitiousActeLegislatif = z.infer<typeof AmbitiousActeLegislatifSchema>;

export const PurpleActeursSchema = z.object({
    "acteur": ActeursActeurClassSchema,
});
export type PurpleActeurs = z.infer<typeof PurpleActeursSchema>;

export const CunningActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": IndecentCodeActeSchema,
    "libelleActe": IndigoLibelleActeSchema,
    "organeRef": PurpleOrganeRefSchema,
    "dateActe": z.coerce.date(),
    "actesLegislatifs": z.null(),
    "texteLoiRef": z.string().optional(),
    "infoJO": InfoJoSchema.optional(),
    "urlEcheancierLoi": z.union([z.null(), z.string()]).optional(),
    "codeLoi": z.string().optional(),
    "titreLoi": z.string().optional(),
    "@_xsi:type": IndigoXsiTypeSchema,
    "texteAssocie": z.string().optional(),
    "texteAdopte": z.null().optional(),
    "casSaisine": CasSaisineSchema.optional(),
    "initiateurs": z.string().optional(),
    "motif": MotifSchema.optional(),
});
export type CunningActeLegislatif = z.infer<typeof CunningActeLegislatifSchema>;

export const BraggadociousActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": AmbitiousCodeActeSchema,
    "libelleActe": PurpleLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.coerce.date(),
    "actesLegislatifs": z.null(),
    "@_xsi:type": TentacledXsiTypeSchema,
    "rapporteurs": StickyRapporteursSchema.optional(),
    "reunion": z.null().optional(),
    "reunionRef": z.union([z.null(), z.string()]).optional(),
    "odjRef": z.string().optional(),
    "texteAssocie": z.string().optional(),
    "texteAdopte": z.union([z.null(), z.string()]).optional(),
    "statutConclusion": IonSchema.optional(),
    "voteRefs": z.null().optional(),
});
export type BraggadociousActeLegislatif = z.infer<typeof BraggadociousActeLegislatifSchema>;

export const ActeLegislatif3Schema = z.object({
    "uid": z.string(),
    "codeActe": TentacledCodeActeSchema,
    "libelleActe": PurpleLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.union([z.coerce.date(), z.null()]),
    "actesLegislatifs": z.null(),
    "@_xsi:type": TentacledXsiTypeSchema,
    "rapporteurs": IndigoRapporteursSchema.optional(),
    "reunion": z.null().optional(),
    "texteAssocie": z.string().optional(),
    "texteAdopte": z.union([z.null(), z.string()]).optional(),
    "reunionRef": z.string().optional(),
    "odjRef": z.string().optional(),
});
export type ActeLegislatif3 = z.infer<typeof ActeLegislatif3Schema>;

export const ActeLegislatif4Schema = z.object({
    "uid": z.string(),
    "codeActe": TentacledCodeActeSchema,
    "libelleActe": HilariousLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.coerce.date(),
    "actesLegislatifs": z.null(),
    "@_xsi:type": IndecentXsiTypeSchema,
    "voteRefs": VoteRefsSchema.optional(),
    "decision": DecisionSchema.optional(),
    "odSeancejRef": z.null().optional(),
});
export type ActeLegislatif4 = z.infer<typeof ActeLegislatif4Schema>;

export const ActeLegislatif6Schema = z.object({
    "uid": z.string(),
    "codeActe": FriskyCodeActeSchema,
    "libelleActe": CunningLibelleActeSchema,
    "organeRef": z.string(),
    "dateActe": z.coerce.date(),
    "actesLegislatifs": z.null(),
    "initiateurs": ActeLegislatifInitiateursClassSchema.optional(),
    "@_xsi:type": AmbitiousXsiTypeSchema,
    "rapporteurs": IndecentRapporteursSchema.optional(),
    "reunion": z.null().optional(),
    "texteAssocie": z.string().optional(),
    "texteAdopte": z.null().optional(),
});
export type ActeLegislatif6 = z.infer<typeof ActeLegislatif6Schema>;

export const ThemesSchema = z.object({
    "theme": ThemeSchema,
    "@_niveau": z.string(),
});
export type Themes = z.infer<typeof ThemesSchema>;

export const FluffyActeursSchema = z.object({
    "acteur": z.union([z.array(ActeurElementSchema), ActeurElementSchema]),
});
export type FluffyActeurs = z.infer<typeof FluffyActeursSchema>;

export const OrganeSchema = z.object({
    "organeRef": OrganeRefClassSchema,
});
export type Organe = z.infer<typeof OrganeSchema>;

export const MissionsSchema = z.object({
    "mission": z.union([z.array(MissionElementSchema), MissionElementSchema]),
});
export type Missions = z.infer<typeof MissionsSchema>;

export const StickyActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": PurpleCodeActeSchema,
    "libelleActe": PurpleLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.union([z.coerce.date(), z.null()]),
    "actesLegislatifs": z.null(),
    "@_xsi:type": TentacledXsiTypeSchema,
    "rapporteurs": PurpleRapporteursSchema.optional(),
    "reunion": z.null().optional(),
    "texteAssocie": z.string().optional(),
    "texteAdopte": z.union([z.null(), z.string()]).optional(),
    "reunionRef": z.string().optional(),
    "odjRef": z.string().optional(),
});
export type StickyActeLegislatif = z.infer<typeof StickyActeLegislatifSchema>;

export const IndigoActesLegislatifsSchema = z.object({
    "acteLegislatif": z.union([z.array(HilariousActeLegislatifSchema), AmbitiousActeLegislatifSchema]),
});
export type IndigoActesLegislatifs = z.infer<typeof IndigoActesLegislatifsSchema>;

export const ActeLegislatifInitiateurSchema = z.object({
    "acteurs": PurpleActeursSchema,
});
export type ActeLegislatifInitiateur = z.infer<typeof ActeLegislatifInitiateurSchema>;

export const AmbitiousActesLegislatifsSchema = z.object({
    "acteLegislatif": z.union([z.array(BraggadociousActeLegislatifSchema), ActeLegislatif1Schema]),
});
export type AmbitiousActesLegislatifs = z.infer<typeof AmbitiousActesLegislatifsSchema>;

export const CunningActesLegislatifsSchema = z.object({
    "acteLegislatif": z.union([z.array(ActeLegislatif3Schema), ActeLegislatif4Schema]),
});
export type CunningActesLegislatifs = z.infer<typeof CunningActesLegislatifsSchema>;

export const MagentaActesLegislatifsSchema = z.object({
    "acteLegislatif": z.union([z.array(ActeLegislatif6Schema), ActeLegislatif7Schema]),
});
export type MagentaActesLegislatifs = z.infer<typeof MagentaActesLegislatifsSchema>;

export const IndexationSchema = z.object({
    "themes": ThemesSchema,
});
export type Indexation = z.infer<typeof IndexationSchema>;

export const OrganesSchema = z.object({
    "organe": z.array(OrganeSchema),
});
export type Organes = z.infer<typeof OrganesSchema>;

export const MissionMinefiSchema = z.object({
    "typeMission": MissionMinefiTypeMissionSchema,
    "codeMission": z.string().optional(),
    "libelleLong": z.string(),
    "libelleCourt": z.string(),
    "typeBudget": TypeBudgetSchema,
    "missions": MissionsSchema.optional(),
});
export type MissionMinefi = z.infer<typeof MissionMinefiSchema>;

export const StickyActesLegislatifsSchema = z.object({
    "acteLegislatif": z.union([z.array(StickyActeLegislatifSchema), IndigoActeLegislatifSchema]),
});
export type StickyActesLegislatifs = z.infer<typeof StickyActesLegislatifsSchema>;

export const IndecentActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": StickyCodeActeSchema,
    "libelleActe": TentacledLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.union([z.coerce.date(), z.null()]),
    "actesLegislatifs": z.union([IndigoActesLegislatifsSchema, z.null()]),
    "@_xsi:type": PurpleXsiTypeSchema,
    "statutConclusion": FluffyStatutConclusionSchema.optional(),
    "reunionRef": z.union([z.null(), z.string()]).optional(),
    "voteRefs": z.union([VoteRefsSchema, z.null()]).optional(),
    "textesAssocies": FluffyTextesAssociesSchema.optional(),
    "odjRef": z.string().optional(),
    "texteAssocie": z.string().optional(),
    "dateRetrait": z.null().optional(),
});
export type IndecentActeLegislatif = z.infer<typeof IndecentActeLegislatifSchema>;

export const MischievousActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": CunningCodeActeSchema,
    "libelleActe": TentacledLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.union([z.coerce.date(), z.null()]),
    "actesLegislatifs": z.union([AmbitiousActesLegislatifsSchema, z.null()]),
    "reunionRef": z.union([z.null(), z.string()]).optional(),
    "odjRef": z.string().optional(),
    "@_xsi:type": PurpleXsiTypeSchema,
    "statutConclusion": StickyStatutConclusionSchema.optional(),
    "voteRefs": z.union([VoteRefsSchema, z.null()]).optional(),
    "textesAssocies": TentacledTextesAssociesSchema.optional(),
    "texteAssocie": z.string().optional(),
    "dateRetrait": z.null().optional(),
});
export type MischievousActeLegislatif = z.infer<typeof MischievousActeLegislatifSchema>;

export const ActeLegislatif2Schema = z.object({
    "uid": z.string(),
    "codeActe": CunningCodeActeSchema,
    "libelleActe": AmbitiousLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.union([z.coerce.date(), z.null()]),
    "actesLegislatifs": z.union([CunningActesLegislatifsSchema, z.null()]),
    "@_xsi:type": PurpleXsiTypeSchema,
    "statutConclusion": IndigoStatutConclusionSchema.optional(),
    "reunionRef": z.union([z.null(), z.string()]).optional(),
    "voteRefs": z.union([VoteRefsSchema, z.null()]).optional(),
    "textesAssocies": StickyTextesAssociesSchema.optional(),
    "decision": DecisionSchema.optional(),
    "odSeancejRef": z.null().optional(),
    "odjRef": z.string().optional(),
    "texteAssocie": z.string().optional(),
    "dateRetrait": z.null().optional(),
});
export type ActeLegislatif2 = z.infer<typeof ActeLegislatif2Schema>;

export const ActeLegislatif5Schema = z.object({
    "uid": z.string(),
    "codeActe": MischievousCodeActeSchema,
    "libelleActe": MagentaLibelleActeSchema,
    "organeRef": z.string(),
    "dateActe": z.union([z.coerce.date(), z.null()]),
    "actesLegislatifs": z.union([MagentaActesLegislatifsSchema, z.null()]),
    "texteAssocie": z.string().optional(),
    "texteAdopte": z.null().optional(),
    "@_xsi:type": HilariousXsiTypeSchema,
});
export type ActeLegislatif5 = z.infer<typeof ActeLegislatif5Schema>;

export const InitiateurInitiateurSchema = z.object({
    "acteurs": FluffyActeursSchema.optional(),
    "organes": OrganesSchema.optional(),
});
export type InitiateurInitiateur = z.infer<typeof InitiateurInitiateurSchema>;

export const EtudePlfSchema = z.object({
    "uid": z.string(),
    "organeRef": EtudePlfOrganeRefSchema,
    "texteAssocie": z.string().optional(),
    "rapporteur": z.union([z.array(RapporteursRapporteurClassSchema), RapporteursRapporteurClassSchema]).optional(),
    "missionMinefi": MissionMinefiSchema,
    "ordreDIQS": z.number(),
    "ordreCommission": z.number(),
});
export type EtudePlf = z.infer<typeof EtudePlfSchema>;

export const TentacledActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": FluffyCodeActeSchema,
    "libelleActe": TentacledLibelleActeSchema,
    "organeRef": z.string(),
    "dateActe": z.union([z.coerce.date(), z.null()]),
    "actesLegislatifs": z.union([StickyActesLegislatifsSchema, z.null()]),
    "reunionRef": z.union([z.null(), z.string()]).optional(),
    "odjRef": z.string().optional(),
    "@_xsi:type": PurpleXsiTypeSchema,
    "typeMotion": IonSchema.optional(),
    "dateRetrait": z.null().optional(),
    "voteRefs": z.union([VoteRefsSchema, z.null()]).optional(),
    "statutConclusion": PurpleStatutConclusionSchema.optional(),
    "textesAssocies": PurpleTextesAssociesSchema.optional(),
    "auteurMotion": z.string().optional(),
    "rapporteurs": FluffyRapporteursSchema.optional(),
    "reunion": z.null().optional(),
    "texteAssocie": z.string().optional(),
    "texteAdopte": z.union([z.null(), z.string()]).optional(),
});
export type TentacledActeLegislatif = z.infer<typeof TentacledActeLegislatifSchema>;

export const HilariousActesLegislatifsSchema = z.object({
    "acteLegislatif": z.union([z.array(MischievousActeLegislatifSchema), ActeLegislatif2Schema]),
});
export type HilariousActesLegislatifs = z.infer<typeof HilariousActesLegislatifsSchema>;

export const PlfSchema = z.object({
    "EtudePLF": z.array(EtudePlfSchema),
});
export type Plf = z.infer<typeof PlfSchema>;

export const TentacledActesLegislatifsSchema = z.object({
    "acteLegislatif": z.union([z.array(TentacledActeLegislatifSchema), IndecentActeLegislatifSchema]),
});
export type TentacledActesLegislatifs = z.infer<typeof TentacledActesLegislatifsSchema>;

export const FriskyActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": MagentaCodeActeSchema,
    "libelleActe": StickyLibelleActeSchema,
    "organeRef": FluffyOrganeRefSchema,
    "dateActe": z.union([z.coerce.date(), z.null()]),
    "actesLegislatifs": z.union([HilariousActesLegislatifsSchema, z.null(), z.string()]),
    "texteAssocie": z.string().optional(),
    "@_xsi:type": FluffyXsiTypeSchema,
    "dateRetrait": z.null().optional(),
    "typeDeclaration": IonSchema.optional(),
    "contributionInternaute": FluffyContributionInternauteSchema.optional(),
});
export type FriskyActeLegislatif = z.infer<typeof FriskyActeLegislatifSchema>;

export const FluffyActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": IndigoCodeActeSchema,
    "libelleActe": StickyLibelleActeSchema,
    "organeRef": z.string(),
    "dateActe": z.union([z.coerce.date(), z.null()]),
    "actesLegislatifs": z.union([TentacledActesLegislatifsSchema, z.null(), z.string()]),
    "texteAssocie": z.string().optional(),
    "@_xsi:type": FluffyXsiTypeSchema,
    "provenance": ProvenanceSchema.optional(),
    "depotInitialLectureDefinitiveRef": z.union([z.null(), z.string()]).optional(),
    "initiateur": ActeLegislatifInitiateurSchema.optional(),
    "statutConclusion": TentacledStatutConclusionSchema.optional(),
    "reunionRef": z.null().optional(),
    "voteRefs": z.null().optional(),
    "casSaisine": CasSaisineSchema.optional(),
    "initiateurs": z.union([InitiateursInitiateursSchema, z.string()]).optional(),
    "motif": MotifSchema.optional(),
    "urlConclusion": z.string().optional(),
    "numDecision": z.number().optional(),
    "anneeDecision": z.number().optional(),
    "contributionInternaute": PurpleContributionInternauteSchema.optional(),
    "typeDeclaration": IonSchema.optional(),
});
export type FluffyActeLegislatif = z.infer<typeof FluffyActeLegislatifSchema>;

export const IndecentActesLegislatifsSchema = z.object({
    "acteLegislatif": z.union([z.array(FriskyActeLegislatifSchema), ActeLegislatif5Schema]),
});
export type IndecentActesLegislatifs = z.infer<typeof IndecentActesLegislatifsSchema>;

export const FluffyActesLegislatifsSchema = z.object({
    "acteLegislatif": z.union([z.array(FluffyActeLegislatifSchema), CunningActeLegislatifSchema]),
});
export type FluffyActesLegislatifs = z.infer<typeof FluffyActesLegislatifsSchema>;

export const MagentaActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": BraggadociousCodeActeSchema,
    "libelleActe": FriskyLibelleActeSchema,
    "organeRef": EtudePlfOrganeRefSchema,
    "dateActe": z.null(),
    "actesLegislatifs": IndecentActesLegislatifsSchema,
    "@_xsi:type": PurpleXsiTypeSchema,
});
export type MagentaActeLegislatif = z.infer<typeof MagentaActeLegislatifSchema>;

export const PurpleActeLegislatifSchema = z.object({
    "uid": z.string(),
    "codeActe": HilariousCodeActeSchema,
    "libelleActe": IndecentLibelleActeSchema,
    "organeRef": z.string(),
    "dateActe": z.null(),
    "actesLegislatifs": FluffyActesLegislatifsSchema,
    "@_xsi:type": PurpleXsiTypeSchema,
    "@_xmlns:xsi": z.string().optional(),
});
export type PurpleActeLegislatif = z.infer<typeof PurpleActeLegislatifSchema>;

export const PurpleActesLegislatifsSchema = z.object({
    "acteLegislatif": z.union([z.array(PurpleActeLegislatifSchema), MagentaActeLegislatifSchema]),
});
export type PurpleActesLegislatifs = z.infer<typeof PurpleActesLegislatifsSchema>;

export const DossierParlementaireSchema = z.object({
    "uid": z.string(),
    "legislature": z.number(),
    "titreDossier": TitreDossierSchema,
    "procedureParlementaire": ProcedureParlementaireSchema,
    "initiateur": z.union([InitiateurInitiateurSchema, z.string()]),
    "actesLegislatifs": z.union([PurpleActesLegislatifsSchema, z.string()]),
    "fusionDossier": z.union([FusionDossierClassSchema, z.string()]),
    "@_xmlns": z.string(),
    "@_xmlns:xsi": z.string().optional(),
    "@_xsi:type": DossierParlementaireXsiTypeSchema.optional(),
    "indexation": IndexationSchema.optional(),
    "PLF": PlfSchema.optional(),
});
export type DossierParlementaire = z.infer<typeof DossierParlementaireSchema>;

export const DossierLegislatifSchema = z.object({
    "?xml": XmlSchema,
    "dossierParlementaire": DossierParlementaireSchema,
});
export type DossierLegislatif = z.infer<typeof DossierLegislatifSchema>;
