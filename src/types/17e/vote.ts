import * as z from "zod";


export const LieuVoteSchema = z.enum([
    "Hémicycle",
    "Salons",
]);
export type LieuVote = z.infer<typeof LieuVoteSchema>;


export const ActeurRefSchema = z.string();
export type ActeurRef = z.infer<typeof ActeurRefSchema>;


export const PurpleMandatRefSchema = z.string();
export type PurpleMandatRef = z.infer<typeof PurpleMandatRefSchema>;


export const ModePublicationDesVotesSchema = z.enum([
    "DecompteNominatif",
]);
export type ModePublicationDesVotes = z.infer<typeof ModePublicationDesVotesSchema>;


export const ScrutinOrganeRefSchema = z.enum([
    "PO838901",
]);
export type ScrutinOrganeRef = z.infer<typeof ScrutinOrganeRefSchema>;


export const SessionRefSchema = z.enum([
    "SCR5A2025E1",
    "SCR5A2025E2",
    "SCR5A2025O1",
    "SCR5A2026E1",
    "SCR5A2026O1",
]);
export type SessionRef = z.infer<typeof SessionRefSchema>;


export const CodeSchema = z.enum([
    "adopté",
    "rejeté",
]);
export type Code = z.infer<typeof CodeSchema>;


export const LibelleSchema = z.enum([
    "l'Assemblée nationale a adopté",
    "L'Assemblée nationale n'a pas adopté",
]);
export type Libelle = z.infer<typeof LibelleSchema>;


export const CodeTypeVoteSchema = z.enum([
    "MOC",
    "SPO",
    "SPS",
]);
export type CodeTypeVote = z.infer<typeof CodeTypeVoteSchema>;


export const LibelleTypeVoteSchema = z.enum([
    "motion de censure",
    "scrutin public ordinaire",
    "scrutin public solennel",
]);
export type LibelleTypeVote = z.infer<typeof LibelleTypeVoteSchema>;


export const TypeMajoriteSchema = z.enum([
    "Majorité absolue des suffrages exprimés",
    "Majorité requise pour une motion de censure",
]);
export type TypeMajorite = z.infer<typeof TypeMajoriteSchema>;


export const GroupeOrganeRefSchema = z.enum([
    "PO0",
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


export const CausePositionVoteSchema = z.enum([
    "MG",
    "PAN",
    "PSE",
]);
export type CausePositionVote = z.infer<typeof CausePositionVoteSchema>;


export const FluffyMandatRefSchema = z.string();
export type FluffyMandatRef = z.infer<typeof FluffyMandatRefSchema>;


export const PositionMajoritaireSchema = z.enum([
    "abstention",
    "contre",
    "pour",
]);
export type PositionMajoritaire = z.infer<typeof PositionMajoritaireSchema>;


export const EncodingSchema = z.enum([
    "UTF-8",
]);
export type Encoding = z.infer<typeof EncodingSchema>;

export const DemandeurSchema = z.object({
    "texte": z.string(),
    "referenceLegislative": z.null(),
});
export type Demandeur = z.infer<typeof DemandeurSchema>;

export const AbstentionsVotantClassSchema = z.object({
    "acteurRef": z.array(ActeurRefSchema),
    "mandatRef": PurpleMandatRefSchema,
    "parDelegation": z.boolean(),
    "numPlace": z.number(),
});
export type AbstentionsVotantClass = z.infer<typeof AbstentionsVotantClassSchema>;

export const PurpleContresSchema = z.object({
    "votant": z.union([z.array(AbstentionsVotantClassSchema), AbstentionsVotantClassSchema]),
});
export type PurpleContres = z.infer<typeof PurpleContresSchema>;

export const DysfonctionnementAbstentionsSchema = z.object({
    "votant": AbstentionsVotantClassSchema,
});
export type DysfonctionnementAbstentions = z.infer<typeof DysfonctionnementAbstentionsSchema>;

export const ContreSchema = z.object({
    "votant": z.union([z.array(AbstentionsVotantClassSchema), AbstentionsVotantClassSchema]),
});
export type Contre = z.infer<typeof ContreSchema>;

export const NonVotantsVolontairesSchema = z.object({
    "votant": AbstentionsVotantClassSchema,
});
export type NonVotantsVolontaires = z.infer<typeof NonVotantsVolontairesSchema>;

export const PourSchema = z.object({
    "votant": z.union([z.array(AbstentionsVotantClassSchema), AbstentionsVotantClassSchema]),
});
export type Pour = z.infer<typeof PourSchema>;

export const NonVotantClassSchema = z.object({
    "votant": z.union([z.array(AbstentionsVotantClassSchema), AbstentionsVotantClassSchema]),
});
export type NonVotantClass = z.infer<typeof NonVotantClassSchema>;

export const NonVotantsVolontaireClassSchema = z.object({
    "votant": AbstentionsVotantClassSchema,
});
export type NonVotantsVolontaireClass = z.infer<typeof NonVotantsVolontaireClassSchema>;

export const PurplePoursSchema = z.object({
    "votant": z.union([z.array(AbstentionsVotantClassSchema), AbstentionsVotantClassSchema]),
});
export type PurplePours = z.infer<typeof PurplePoursSchema>;

export const DossierLegislatifSchema = z.object({
    "libelle": z.string(),
    "dossierRef": z.string(),
});
export type DossierLegislatif = z.infer<typeof DossierLegislatifSchema>;

export const SortSchema = z.object({
    "code": CodeSchema,
    "libelle": LibelleSchema,
});
export type Sort = z.infer<typeof SortSchema>;

export const DecompteSchema = z.object({
    "nonVotants": z.number(),
    "pour": z.number(),
    "contre": z.number(),
    "abstentions": z.number(),
    "nonVotantsVolontaires": z.number(),
});
export type Decompte = z.infer<typeof DecompteSchema>;

export const TypeVoteSchema = z.object({
    "codeTypeVote": CodeTypeVoteSchema,
    "libelleTypeVote": LibelleTypeVoteSchema,
    "typeMajorite": TypeMajoriteSchema,
});
export type TypeVote = z.infer<typeof TypeVoteSchema>;

export const PurpleVotantSchema = z.object({
    "acteurRef": z.array(ActeurRefSchema),
    "mandatRef": PurpleMandatRefSchema,
    "parDelegation": z.boolean(),
    "numPlace": z.union([z.number(), z.null()]),
});
export type PurpleVotant = z.infer<typeof PurpleVotantSchema>;

export const FluffyContresSchema = z.object({
    "votant": z.union([z.array(PurpleVotantSchema), AbstentionsVotantClassSchema]),
});
export type FluffyContres = z.infer<typeof FluffyContresSchema>;

export const FluffyVotantSchema = z.object({
    "acteurRef": z.array(ActeurRefSchema),
    "mandatRef": FluffyMandatRefSchema,
    "parDelegation": z.boolean(),
    "numPlace": z.union([z.number(), z.null()]),
    "causePositionVote": CausePositionVoteSchema,
});
export type FluffyVotant = z.infer<typeof FluffyVotantSchema>;

export const TentacledVotantSchema = z.object({
    "acteurRef": z.array(ActeurRefSchema),
    "mandatRef": PurpleMandatRefSchema,
    "parDelegation": z.boolean(),
    "numPlace": z.union([z.number(), z.null()]),
    "causePositionVote": CausePositionVoteSchema,
});
export type TentacledVotant = z.infer<typeof TentacledVotantSchema>;

export const FluffyPoursSchema = z.object({
    "votant": z.union([z.array(PurpleVotantSchema), AbstentionsVotantClassSchema]),
});
export type FluffyPours = z.infer<typeof FluffyPoursSchema>;

export const XmlSchema = z.object({
    "@_version": z.string(),
    "@_encoding": EncodingSchema,
});
export type Xml = z.infer<typeof XmlSchema>;

export const AbstentionClassSchema = z.object({
    "votant": z.union([z.array(AbstentionsVotantClassSchema), AbstentionsVotantClassSchema]),
});
export type AbstentionClass = z.infer<typeof AbstentionClassSchema>;

export const DysfonctionnementSchema = z.object({
    "nonVotants": z.null(),
    "pour": z.union([PourSchema, z.null()]),
    "contre": z.union([ContreSchema, z.null()]),
    "abstentions": z.union([DysfonctionnementAbstentionsSchema, z.null()]),
    "nonVotantsVolontaires": z.union([NonVotantsVolontairesSchema, z.null()]),
});
export type Dysfonctionnement = z.infer<typeof DysfonctionnementSchema>;

export const ObjetSchema = z.object({
    "libelle": z.string(),
    "dossierLegislatif": z.union([DossierLegislatifSchema, z.null()]),
    "referenceLegislative": z.null(),
});
export type Objet = z.infer<typeof ObjetSchema>;

export const SyntheseVoteSchema = z.object({
    "nombreVotants": z.number(),
    "suffragesExprimes": z.number(),
    "nbrSuffragesRequis": z.number(),
    "annonce": LibelleSchema,
    "decompte": DecompteSchema,
});
export type SyntheseVote = z.infer<typeof SyntheseVoteSchema>;

export const AbstentionsAbstentionsSchema = z.object({
    "votant": z.union([z.array(PurpleVotantSchema), AbstentionsVotantClassSchema]),
});
export type AbstentionsAbstentions = z.infer<typeof AbstentionsAbstentionsSchema>;

export const NonVotantsClassSchema = z.object({
    "votant": z.union([z.array(FluffyVotantSchema), TentacledVotantSchema]),
});
export type NonVotantsClass = z.infer<typeof NonVotantsClassSchema>;

export const MiseAuPointSchema = z.object({
    "nonVotants": z.array(z.union([NonVotantClassSchema, z.null(), z.string()])),
    "pours": z.union([PurplePoursSchema, z.string()]),
    "abstentions": z.array(z.union([AbstentionClassSchema, z.null(), z.string()])),
    "nonVotantsVolontaires": z.array(z.union([NonVotantsVolontaireClassSchema, z.null(), z.string()])),
    "contres": z.union([PurpleContresSchema, z.string()]),
    "dysfonctionnement": DysfonctionnementSchema,
});
export type MiseAuPoint = z.infer<typeof MiseAuPointSchema>;

export const DecompteNominatifSchema = z.object({
    "nonVotants": z.union([NonVotantsClassSchema, z.string()]),
    "pours": z.union([FluffyPoursSchema, z.string()]),
    "contres": z.union([FluffyContresSchema, z.string()]),
    "abstentions": z.union([AbstentionsAbstentionsSchema, z.string()]),
});
export type DecompteNominatif = z.infer<typeof DecompteNominatifSchema>;

export const VoteClassSchema = z.object({
    "positionMajoritaire": PositionMajoritaireSchema,
    "decompteVoix": DecompteSchema,
    "decompteNominatif": DecompteNominatifSchema,
});
export type VoteClass = z.infer<typeof VoteClassSchema>;

export const GroupeSchema = z.object({
    "organeRef": GroupeOrganeRefSchema,
    "nombreMembresGroupe": z.number(),
    "vote": VoteClassSchema,
});
export type Groupe = z.infer<typeof GroupeSchema>;

export const GroupesSchema = z.object({
    "groupe": z.array(GroupeSchema),
});
export type Groupes = z.infer<typeof GroupesSchema>;

export const OrganeSchema = z.object({
    "organeRef": ScrutinOrganeRefSchema,
    "groupes": GroupesSchema,
});
export type Organe = z.infer<typeof OrganeSchema>;

export const VentilationVotesSchema = z.object({
    "organe": z.array(OrganeSchema),
});
export type VentilationVotes = z.infer<typeof VentilationVotesSchema>;

export const ScrutinSchema = z.object({
    "uid": z.string(),
    "numero": z.number(),
    "organeRef": ScrutinOrganeRefSchema,
    "legislature": z.number(),
    "sessionRef": SessionRefSchema,
    "seanceRef": z.string(),
    "dateScrutin": z.string(),
    "quantiemeJourSeance": z.number(),
    "typeVote": TypeVoteSchema,
    "sort": SortSchema,
    "titre": z.string(),
    "demandeur": DemandeurSchema,
    "objet": ObjetSchema,
    "modePublicationDesVotes": ModePublicationDesVotesSchema,
    "syntheseVote": SyntheseVoteSchema,
    "ventilationVotes": VentilationVotesSchema,
    "miseAuPoint": MiseAuPointSchema,
    "lieuVote": LieuVoteSchema,
    "@_xmlns": z.string(),
    "@_xmlns:xsi": z.string(),
});
export type Scrutin = z.infer<typeof ScrutinSchema>;

export const VoteSchema = z.object({
    "?xml": XmlSchema,
    "scrutin": ScrutinSchema,
});
export type Vote = z.infer<typeof VoteSchema>;
