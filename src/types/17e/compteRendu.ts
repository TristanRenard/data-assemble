import * as z from "zod";


export const PurpleCodeGrammaireSchema = z.enum([
    "FIN_SEAN_1_2",
]);
export type PurpleCodeGrammaire = z.infer<typeof PurpleCodeGrammaireSchema>;


export const PurpleCodeStyleSchema = z.enum([
    "Info Italiques",
    "NORMAL",
    "Signature droite",
    "Sous-tit_info",
    "Titre",
]);
export type PurpleCodeStyle = z.infer<typeof PurpleCodeStyleSchema>;


export const FluffyCodeGrammaireSchema = z.string();
export type FluffyCodeGrammaire = z.infer<typeof FluffyCodeGrammaireSchema>;


export const IdActeurSchema = z.string();
export type IdActeur = z.infer<typeof IdActeurSchema>;


export const PurpleNomSchema = z.enum([
    "M. Emeric Salmon",
    "M. le président",
    "M. Vincent Descoeur",
    "Mme la présidente",
]);
export type PurpleNom = z.infer<typeof PurpleNomSchema>;


export const RoledebatSchema = z.enum([
    "president",
]);
export type Roledebat = z.infer<typeof RoledebatSchema>;


export const SupElementSchema = z.enum([
    "e",
    "",
    "er",
    "es",
    "–",
    "iπ",
    "o",
    "os",
    "r",
    "re",
    "s",
    "ème",
]);
export type SupElement = z.infer<typeof SupElementSchema>;


export const ItaliqueTextEnumSchema = z.enum([
    "(La séance est levée, le jeudi 1mai 2025, à zéro heure cinq.)",
    "Le directeur des comptes rendusSerge Ezdra",
]);
export type ItaliqueTextEnum = z.infer<typeof ItaliqueTextEnumSchema>;


export const TypeDebatSchema = z.enum([
    "PLF",
    "PLFSS",
]);
export type TypeDebat = z.infer<typeof TypeDebatSchema>;


export const TexteEnumSchema = z.enum([
    "Ajournement des travaux",
    "Clôture de la session extraordinaire",
    "Levée de la séance",
    "Ordre du jour de la prochaine séance",
]);
export type TexteEnum = z.infer<typeof TexteEnumSchema>;


export const OuvertureSeanceCodeGrammaireSchema = z.enum([
    "OUV_SEAN_1_1",
]);
export type OuvertureSeanceCodeGrammaire = z.infer<typeof OuvertureSeanceCodeGrammaireSchema>;


export const OuvertureSeanceCodeStyleSchema = z.enum([
    "Présidence",
]);
export type OuvertureSeanceCodeStyle = z.infer<typeof OuvertureSeanceCodeStyleSchema>;


export const IdMandatSchema = z.string();
export type IdMandat = z.infer<typeof IdMandatSchema>;


export const FluffyNomSchema = z.enum([
    "M. Benjamin Lucas-Lundy",
    "M. Gérald Darmanin",
    "M. Hadrien Clouet",
    "M. le président",
    "M. Nicolas Sansu",
    "M. Sébastien Lecornu",
    "M. Sébastien Peytavie",
    "M. Thibault Bazin",
    "Mme la présidente",
    "Mme Sandra Regol",
]);
export type FluffyNom = z.infer<typeof FluffyNomSchema>;


export const TentacledCodeGrammaireSchema = z.enum([
    "INTERRUPTION_1_10",
    "OUV_SEAN_2_1",
    "OUV_SEAN_2_2",
    "PAROLE_GENERIQUE",
    "SUSP_BREVE_1_1",
]);
export type TentacledCodeGrammaire = z.infer<typeof TentacledCodeGrammaireSchema>;


export const CodeParoleSchema = z.enum([
    "AVIS_COM_1_10",
    "AVIS_COM_1_20",
    "AVIS_GVT_1_10",
    "AVIS_GVT_1_20",
    "",
    "PAROLE_1_1",
    "PAROLE_1_2",
    "PRESIDE_DISCOURS_1_10",
]);
export type CodeParole = z.infer<typeof CodeParoleSchema>;


export const FluffyCodeStyleSchema = z.enum([
    "Info Italiques",
    "NORMAL",
    "Sous-tit_p_cap",
]);
export type FluffyCodeStyle = z.infer<typeof FluffyCodeStyleSchema>;


export const PurpleQualiteSchema = z.enum([
    "",
    "garde des sceaux, ministre de la justice",
    "premier ministre",
]);
export type PurpleQualite = z.infer<typeof PurpleQualiteSchema>;


export const TentacledCodeStyleSchema = z.enum([
    "Parties PLF",
    "Sous-tit_info",
    "Sous-tit_p_cap",
    "Sous-titre bdc",
    "Suspension rappel",
    "Titre",
    "Titre en ital",
]);
export type TentacledCodeStyle = z.infer<typeof TentacledCodeStyleSchema>;


export const IdNominationOpSchema = z.enum([
    "PM845400",
    "PM846633",
    "PM846634",
    "PM846635",
    "PM846636",
    "PM846637",
    "PM846774",
    "PM849318",
    "PM873242",
    "PM873243",
    "PM873244",
    "PM873245",
    "PM873246",
    "PM873247",
]);
export type IdNominationOp = z.infer<typeof IdNominationOpSchema>;


export const TextElementSchema = z.enum([
    "bis",
    "bis (seconde délibération)",
    "quater (seconde délibération)",
    "Rappel au règlement",
    "Rappels au règlement",
    "(seconde délibération)",
    "(suite)",
    "Suspension et reprise de la séance",
    "ter (seconde délibération)",
]);
export type TextElement = z.infer<typeof TextElementSchema>;


export const TexteTexteSchema = z.enum([
    "Présidence de M. Christophe Blanchet",
    "Présidence de M. José Gonzalez, doyen d’âge",
    "Présidence de M. Jérémie Iordanoff",
    "Présidence de M. Roland Lescure",
    "Présidence de M. Sébastien Chenu",
    "Présidence de M. Xavier Breton",
    "Présidence de Mme Clémence Guetté",
    "Présidence de Mme Hélène Laporte",
    "Présidence de Mme Marie-Agnès Poussier-Winsback",
    "Présidence de Mme Nadège Abomangoli",
    "Présidence de Mme Naïma Moutchou",
    "Présidence de Mme Yaël Braun-Pivet",
    "Présidence de M. Xavier Breton,",
]);
export type TexteTexte = z.infer<typeof TexteTexteSchema>;


export const ChangementPresidenceCodeGrammaireSchema = z.enum([
    "CHGT_PRES_2_2",
    "SUSP_SEAN_PRES_1_2",
]);
export type ChangementPresidenceCodeGrammaire = z.infer<typeof ChangementPresidenceCodeGrammaireSchema>;


export const FluffyQualiteSchema = z.string();
export type FluffyQualite = z.infer<typeof FluffyQualiteSchema>;


export const TentacledQualiteSchema = z.enum([
    "",
    "garde des sceaux",
    "ministre",
]);
export type TentacledQualite = z.infer<typeof TentacledQualiteSchema>;


export const ValeurSchema = z.enum([
    "",
    "M. Jean-Claude Raux;;Null;;794154 M. Damien Girard;;Null;;841419",
]);
export type Valeur = z.infer<typeof ValeurSchema>;


export const StickyCodeGrammaireSchema = z.string();
export type StickyCodeGrammaire = z.infer<typeof StickyCodeGrammaireSchema>;


export const IndigoCodeGrammaireSchema = z.string();
export type IndigoCodeGrammaire = z.infer<typeof IndigoCodeGrammaireSchema>;


export const StickyQualiteSchema = z.enum([
    "",
    "président de la commission des lois",
    "rapporteure",
]);
export type StickyQualite = z.infer<typeof StickyQualiteSchema>;


export const DecisionSchema = z.enum([
    "ADOPTION amendement (main levée) adt",
    "ADOPTION d’un article (vote à main levée)",
    "ADOPTION d’un sous-amendement (main levée) ss-adt",
    "ADOPTION de plusieurs amendements (main levée) adts",
    "ADOPTION de plusieurs sous-amendements (main levée) ss-adts",
    "",
    "REJET d’un amendement (main levée) adt",
    "REJET d’un article (vote à main levée)",
    "REJET d’un sous-amendement (main levée) ss-adt",
    "REJET de plusieurs amendements (main levée) adts",
    "REJET de plusieurs sous-amendements (main levée) ss-adts",
    "REJET motion de rejet préalable (main levée)",
]);
export type Decision = z.infer<typeof DecisionSchema>;


export const ArtSchema = z.enum([
    "Après_ 12",
    "",
]);
export type Art = z.infer<typeof ArtSchema>;


export const IndecentCodeGrammaireSchema = z.string();
export type IndecentCodeGrammaire = z.infer<typeof IndecentCodeGrammaireSchema>;


export const IndigoQualiteSchema = z.enum([
    "",
    "ministre",
    "ministre délégué",
    "ministre déléguée",
    "président de la commission des finances",
    "président de la commission spéciale",
    "rapporteur",
    "rapporteur de la commission des affaires sociales",
    "rapporteur général",
    "rapporteur pour avis",
    "rapporteure",
    "rapporteure de la commission des affaires sociales",
]);
export type IndigoQualite = z.infer<typeof IndigoQualiteSchema>;


export const TentacledNomSchema = z.enum([
    "",
    "M. Philippe Vigier",
    "Mme Élise Leboucher",
]);
export type TentacledNom = z.infer<typeof TentacledNomSchema>;


export const PurpleBibardSchema = z.enum([
    "(n[[o]] 2915 rectifié)",
]);
export type PurpleBibard = z.infer<typeof PurpleBibardSchema>;


export const StructureSchema = z.enum([
    "Oui",
]);
export type Structure = z.infer<typeof StructureSchema>;


export const StickyCodeStyleSchema = z.enum([
    "Info Italiques",
    "NORMAL",
    "Sous-titre bdc",
]);
export type StickyCodeStyle = z.infer<typeof StickyCodeStyleSchema>;


export const FluffyBibardSchema = z.enum([
    "(n[[o]] 2468)",
    "(n[[o]] 2697)",
]);
export type FluffyBibard = z.infer<typeof FluffyBibardSchema>;


export const TentacledBibardSchema = z.enum([
    "",
    "(n[[o]] 1364)",
    "(n[[o]] 1583)",
    "(n[[o]] 2453)",
    "(n[[o]] 2765)",
    "2250 rectifié",
]);
export type TentacledBibard = z.infer<typeof TentacledBibardSchema>;


export const IndecentQualiteSchema = z.enum([
    "",
    "président de la commission des affaires sociales",
    "rapporteur",
    "rapporteur général",
    "rapporteure pour avis",
    "suppléant M. le président de la commission des affaires sociales",
]);
export type IndecentQualite = z.infer<typeof IndecentQualiteSchema>;


export const StickyBibardSchema = z.enum([
    "",
    "(n[[o]] 2468)",
    "(n[[o]] 2835)",
    "(n[[o]] 2984)",
]);
export type StickyBibard = z.infer<typeof StickyBibardSchema>;


export const IndigoBibardSchema = z.enum([
    "(n[[o]] 1191)",
    "(n[[o]] 1364)",
    "(n[[o]] 2250)",
    "(n[[o]] 2453)",
]);
export type IndigoBibard = z.infer<typeof IndigoBibardSchema>;


export const IndecentBibardSchema = z.enum([
    "(n[[o]] 1364)",
    "(n[[o]] 691)",
]);
export type IndecentBibard = z.infer<typeof IndecentBibardSchema>;


export const Italique7Schema = z.enum([
    "Suspension et reprise de la séance",
    "Suspensions et reprises de la séance",
]);
export type Italique7 = z.infer<typeof Italique7Schema>;


export const HilariousBibardSchema = z.enum([
    "",
    "(n[[o]] 1191)",
    "(n[[o]] 1364)",
]);
export type HilariousBibard = z.infer<typeof HilariousBibardSchema>;


export const AmbitiousBibardSchema = z.enum([
    "",
    "(n[[o]] 2123)",
]);
export type AmbitiousBibard = z.infer<typeof AmbitiousBibardSchema>;


export const HilariousQualiteSchema = z.enum([
    "",
    "ministre",
    "président de la commission des affaires européennes",
    "président de la commission des affaires étrangères",
]);
export type HilariousQualite = z.infer<typeof HilariousQualiteSchema>;


export const SessionSchema = z.enum([
    "deuxième session extraordinaire 2025",
    "Première session extraordinaire 2025",
    "Première session extraordinaire 2026",
    "Session de droit juillet 2024",
    "Session ordinaire 2024-2025",
    "Session ordinaire 2025 -2026",
    "Session ordinaire 2025-2026",
]);
export type Session = z.infer<typeof SessionSchema>;


export const DiffusionSchema = z.enum([
    "public",
]);
export type Diffusion = z.infer<typeof DiffusionSchema>;


export const EnvironnementSchema = z.enum([
    "PROD",
]);
export type Environnement = z.infer<typeof EnvironnementSchema>;


export const EtatSchema = z.enum([
    "complet",
    "provisoire",
]);
export type Etat = z.infer<typeof EtatSchema>;


export const NumSeanceJourEnumSchema = z.enum([
    "Unique",
]);
export type NumSeanceJourEnum = z.infer<typeof NumSeanceJourEnumSchema>;


export const Italique8Schema = z.string();
export type Italique8 = z.infer<typeof Italique8Schema>;


export const IntituleEnumSchema = z.enum([
    "Article 17",
    "Article 2",
    "Article 3",
    "Article liminaire",
    "Article unique",
    "Article unique",
]);
export type IntituleEnum = z.infer<typeof IntituleEnumSchema>;


export const Italique9Schema = z.enum([
    "Deuxième partie (suite)",
    "Deuxième partie(suite)",
    "suite",
    "Première partie",
    "Première partie (suite)",
    "(suite)",
    "Troisième partie",
    "Troisième partie (suite)",
]);
export type Italique9 = z.infer<typeof Italique9Schema>;


export const PurpleTextSchema = z.enum([
    "Deuxième partie",
    "Discussion des articles",
    "Première partie",
    "Présentation",
    "Discussion des articles ()",
    "Troisième partie",
]);
export type PurpleText = z.infer<typeof PurpleTextSchema>;


export const FluffyTextSchema = z.enum([
    "Après l’article 1",
    "Article 1",
]);
export type FluffyText = z.infer<typeof FluffyTextSchema>;


export const Italique10Schema = z.enum([
    "Demande de vérification du quorum",
    "octies",
    "octies (suite)",
    "Rappel au règlement",
    "Rappels au règlement",
    "Reprise de la discussion",
    "Reprise du débat",
    "(suite)",
    "Suspension et reprise de la séance",
]);
export type Italique10 = z.infer<typeof Italique10Schema>;


export const TypeAssembleeSchema = z.enum([
    "AN",
]);
export type TypeAssemblee = z.infer<typeof TypeAssembleeSchema>;


export const ValiditeSchema = z.enum([
    "valide",
]);
export type Validite = z.infer<typeof ValiditeSchema>;


export const VersionSchema = z.enum([
    "avant_JO",
]);
export type Version = z.infer<typeof VersionSchema>;


export const SessionRefSchema = z.enum([
    "SCR5A2024D1",
    "SCR5A2025E1",
    "SCR5A2025E2",
    "SCR5A2025O1",
    "SCR5A2026E1",
    "SCR5A2026O1",
]);
export type SessionRef = z.infer<typeof SessionRefSchema>;


export const EncodingSchema = z.enum([
    "UTF-8",
]);
export type Encoding = z.infer<typeof EncodingSchema>;

export const PurpleOrateurSchema = z.object({
    "nom": PurpleNomSchema,
    "id": z.number(),
    "qualite": z.string(),
});
export type PurpleOrateur = z.infer<typeof PurpleOrateurSchema>;

export const ItaliqueClassSchema = z.object({
    "br": z.string(),
    "#text": z.string(),
});
export type ItaliqueClass = z.infer<typeof ItaliqueClassSchema>;

export const PurpleItaliqueSchema = z.object({
    "br": z.string().optional(),
    "#text": ItaliqueTextEnumSchema,
    "exposant": SupElementSchema.optional(),
});
export type PurpleItalique = z.infer<typeof PurpleItaliqueSchema>;

export const FluffyOrateurSchema = z.object({
    "nom": FluffyNomSchema,
    "id": z.number(),
    "qualite": z.string(),
});
export type FluffyOrateur = z.infer<typeof FluffyOrateurSchema>;

export const TentacledOrateurSchema = z.object({
    "nom": FluffyNomSchema,
    "id": z.number(),
    "qualite": PurpleQualiteSchema,
});
export type TentacledOrateur = z.infer<typeof TentacledOrateurSchema>;

export const FluffyTexteSchema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type FluffyTexte = z.infer<typeof FluffyTexteSchema>;

export const TentacledTexteSchema = z.object({
    "italique": z.string(),
});
export type TentacledTexte = z.infer<typeof TentacledTexteSchema>;

export const StickyTexteSchema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type StickyTexte = z.infer<typeof StickyTexteSchema>;

export const IndigoTexteSchema = z.object({
    "italique": TextElementSchema,
});
export type IndigoTexte = z.infer<typeof IndigoTexteSchema>;

export const IndecentTexteSchema = z.object({
    "br": z.union([z.array(z.string()), z.string()]),
    "#text": z.string(),
});
export type IndecentTexte = z.infer<typeof IndecentTexteSchema>;

export const HilariousTexteSchema = z.object({
    "br": z.union([z.array(z.string()), z.string()]),
    "#text": z.string(),
});
export type HilariousTexte = z.infer<typeof HilariousTexteSchema>;

export const StickyOrateurSchema = z.object({
    "nom": z.string(),
    "id": z.number(),
    "qualite": FluffyQualiteSchema,
});
export type StickyOrateur = z.infer<typeof StickyOrateurSchema>;

export const AmbitiousTexteSchema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type AmbitiousTexte = z.infer<typeof AmbitiousTexteSchema>;

export const IndigoOrateurSchema = z.object({
    "nom": z.string(),
    "id": z.number(),
    "qualite": z.string(),
});
export type IndigoOrateur = z.infer<typeof IndigoOrateurSchema>;

export const IndecentOrateurSchema = z.object({
    "nom": z.string(),
    "id": z.number(),
    "qualite": TentacledQualiteSchema,
});
export type IndecentOrateur = z.infer<typeof IndecentOrateurSchema>;

export const CunningTexteSchema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.array(SupElementSchema).optional(),
});
export type CunningTexte = z.infer<typeof CunningTexteSchema>;

export const IndecentOrateursSchema = z.object({
    "orateur": IndigoOrateurSchema,
});
export type IndecentOrateurs = z.infer<typeof IndecentOrateursSchema>;

export const MagentaTexteSchema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.array(z.string()).optional(),
});
export type MagentaTexte = z.infer<typeof MagentaTexteSchema>;

export const HilariousOrateursSchema = z.object({
    "orateur": z.union([z.array(StickyOrateurSchema), IndigoOrateurSchema]),
});
export type HilariousOrateurs = z.infer<typeof HilariousOrateursSchema>;

export const FriskyTexteSchema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type FriskyTexte = z.infer<typeof FriskyTexteSchema>;

export const MischievousTexteSchema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
});
export type MischievousTexte = z.infer<typeof MischievousTexteSchema>;

export const BraggadociousTexteSchema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.array(z.string()).optional(),
    "br": z.array(z.string()).optional(),
});
export type BraggadociousTexte = z.infer<typeof BraggadociousTexteSchema>;

export const FriskyParagrapheSchema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": BraggadociousTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type FriskyParagraphe = z.infer<typeof FriskyParagrapheSchema>;

export const HilariousOrateurSchema = z.object({
    "nom": z.string(),
    "id": z.number(),
    "qualite": StickyQualiteSchema,
});
export type HilariousOrateur = z.infer<typeof HilariousOrateurSchema>;

export const Texte1Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "indice": z.number().optional(),
});
export type Texte1 = z.infer<typeof Texte1Schema>;

export const Texte2Schema = z.object({
    "italique": z.string().optional(),
    "#text": z.string(),
    "@_stime": z.string(),
});
export type Texte2 = z.infer<typeof Texte2Schema>;

export const TentacledChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": ItaliqueClassSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type TentacledChangementPresidence = z.infer<typeof TentacledChangementPresidenceSchema>;

export const CunningOrateursSchema = z.object({
    "orateur": z.union([z.array(StickyOrateurSchema), IndigoOrateurSchema]),
});
export type CunningOrateurs = z.infer<typeof CunningOrateursSchema>;

export const Texte3Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([ItaliqueClassSchema, z.string()])), z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "indice": z.union([z.array(z.number()), z.number()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte3 = z.infer<typeof Texte3Schema>;

export const Texte4Schema = z.object({
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string(),
    "@_stime": z.string().optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "italique": z.string().optional(),
});
export type Texte4 = z.infer<typeof Texte4Schema>;

export const MagentaOrateursSchema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type MagentaOrateurs = z.infer<typeof MagentaOrateursSchema>;

export const FluffyItaliqueSchema = z.object({
    "br": z.string().optional(),
    "#text": z.union([z.number(), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type FluffyItalique = z.infer<typeof FluffyItaliqueSchema>;

export const TentacledItaliqueSchema = z.object({
    "br": z.string().optional(),
    "#text": z.string(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type TentacledItalique = z.infer<typeof TentacledItaliqueSchema>;

export const StickyItaliqueSchema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]),
    "#text": z.string(),
});
export type StickyItalique = z.infer<typeof StickyItaliqueSchema>;

export const AmbitiousOrateurSchema = z.object({
    "nom": z.string(),
    "id": z.number(),
    "qualite": IndigoQualiteSchema,
});
export type AmbitiousOrateur = z.infer<typeof AmbitiousOrateurSchema>;

export const CunningOrateurSchema = z.object({
    "nom": TentacledNomSchema,
    "id": z.number(),
    "qualite": FluffyQualiteSchema,
});
export type CunningOrateur = z.infer<typeof CunningOrateurSchema>;

export const TexteItaliqueClassSchema = z.object({
    "exposant": SupElementSchema,
    "#text": z.string(),
});
export type TexteItaliqueClass = z.infer<typeof TexteItaliqueClassSchema>;

export const IndigoItaliqueSchema = z.object({
    "exposant": SupElementSchema,
    "br": z.string().optional(),
    "#text": z.string(),
});
export type IndigoItalique = z.infer<typeof IndigoItaliqueSchema>;

export const Texte8Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([TexteItaliqueClassSchema, z.string()]).optional(),
    "br": z.string().optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte8 = z.infer<typeof Texte8Schema>;

export const Texte9Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.string().optional(),
});
export type Texte9 = z.infer<typeof Texte9Schema>;

export const Texte10Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte10 = z.infer<typeof Texte10Schema>;

export const Texte11Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), TexteItaliqueClassSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte11 = z.infer<typeof Texte11Schema>;

export const BraggadociousOrateursSchema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type BraggadociousOrateurs = z.infer<typeof BraggadociousOrateursSchema>;

export const Texte12Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema, z.number()]).optional(),
    "#text": z.string(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "indice": z.number().optional(),
});
export type Texte12 = z.infer<typeof Texte12Schema>;

export const Texte13Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "exposant": SupElementSchema.optional(),
    "br": z.string().optional(),
    "italique": z.string().optional(),
});
export type Texte13 = z.infer<typeof Texte13Schema>;

export const IndigoChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": ItaliqueClassSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_nivpoint": z.string().optional(),
});
export type IndigoChangementPresidence = z.infer<typeof IndigoChangementPresidenceSchema>;

export const MagentaOrateurSchema = z.object({
    "nom": z.union([z.number(), z.string()]),
    "id": z.number(),
    "qualite": z.string(),
});
export type MagentaOrateur = z.infer<typeof MagentaOrateurSchema>;

export const IndecentItaliqueSchema = z.object({
    "br": z.string(),
    "#text": z.string().optional(),
});
export type IndecentItalique = z.infer<typeof IndecentItaliqueSchema>;

export const HilariousItaliqueSchema = z.object({
    "br": z.string().optional(),
    "#text": z.string(),
    "exposant": SupElementSchema.optional(),
});
export type HilariousItalique = z.infer<typeof HilariousItaliqueSchema>;

export const Texte15Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([ItaliqueClassSchema, z.string()])), z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte15 = z.infer<typeof Texte15Schema>;

export const Orateurs2Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs2 = z.infer<typeof Orateurs2Schema>;

export const AmbitiousItaliqueSchema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string().optional(),
    "br": z.string().optional(),
});
export type AmbitiousItalique = z.infer<typeof AmbitiousItaliqueSchema>;

export const CunningItaliqueSchema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]),
    "#text": z.string(),
    "br": z.string().optional(),
});
export type CunningItalique = z.infer<typeof CunningItaliqueSchema>;

export const IndecentChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": ItaliqueClassSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema,
    "@_valeur": z.string(),
});
export type IndecentChangementPresidence = z.infer<typeof IndecentChangementPresidenceSchema>;

export const Texte18Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "indice": z.number().optional(),
});
export type Texte18 = z.infer<typeof Texte18Schema>;

export const Texte19Schema = z.object({
    "exposant": z.array(SupElementSchema),
    "br": z.string(),
    "#text": z.string(),
    "@_stime": z.string(),
});
export type Texte19 = z.infer<typeof Texte19Schema>;

export const Orateurs3Schema = z.object({
    "orateur": z.union([z.array(StickyOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs3 = z.infer<typeof Orateurs3Schema>;

export const Texte20Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.union([z.number(), z.string()])), z.number(), z.string()]).optional(),
    "indice": z.number().optional(),
});
export type Texte20 = z.infer<typeof Texte20Schema>;

export const Texte21Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte21 = z.infer<typeof Texte21Schema>;

export const Orateurs4Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs4 = z.infer<typeof Orateurs4Schema>;

export const Texte22Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([TentacledItaliqueSchema, z.number(), z.string()])), CunningItaliqueSchema, z.string()]).optional(),
});
export type Texte22 = z.infer<typeof Texte22Schema>;

export const Texte23Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": TexteItaliqueClassSchema.optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte23 = z.infer<typeof Texte23Schema>;

export const Texte24Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.string().optional(),
});
export type Texte24 = z.infer<typeof Texte24Schema>;

export const Texte25Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), CunningItaliqueSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte25 = z.infer<typeof Texte25Schema>;

export const FriskyOrateurSchema = z.object({
    "nom": z.string(),
    "id": z.number(),
    "qualite": PurpleQualiteSchema,
});
export type FriskyOrateur = z.infer<typeof FriskyOrateurSchema>;

export const Texte26Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.array(z.string()).optional(),
});
export type Texte26 = z.infer<typeof Texte26Schema>;

export const Texte27Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([HilariousItaliqueSchema, z.string()])), TexteItaliqueClassSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte27 = z.infer<typeof Texte27Schema>;

export const Texte28Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.union([ItaliqueClassSchema, z.string()])), TexteItaliqueClassSchema, z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte28 = z.infer<typeof Texte28Schema>;

export const Texte29Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "italique": z.string().optional(),
});
export type Texte29 = z.infer<typeof Texte29Schema>;

export const Texte30Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte30 = z.infer<typeof Texte30Schema>;

export const Texte31Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]),
    "#text": z.string(),
    "@_stime": z.string(),
});
export type Texte31 = z.infer<typeof Texte31Schema>;

export const Orateurs6Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs6 = z.infer<typeof Orateurs6Schema>;

export const Texte32Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.union([TentacledItaliqueSchema, z.number(), z.string()])), CunningItaliqueSchema, z.string()]).optional(),
    "indice": z.union([z.array(z.number()), z.number()]).optional(),
});
export type Texte32 = z.infer<typeof Texte32Schema>;

export const Texte33Schema = z.object({
    "italique": TexteItaliqueClassSchema,
});
export type Texte33 = z.infer<typeof Texte33Schema>;

export const Orateurs7Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs7 = z.infer<typeof Orateurs7Schema>;

export const Texte34Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte34 = z.infer<typeof Texte34Schema>;

export const Texte35Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.array(z.string()).optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte35 = z.infer<typeof Texte35Schema>;

export const Texte36Schema = z.object({
    "br": z.union([z.array(z.string()), z.string()]),
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
});
export type Texte36 = z.infer<typeof Texte36Schema>;

export const Orateurs8Schema = z.object({
    "orateur": z.union([z.array(StickyOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs8 = z.infer<typeof Orateurs8Schema>;

export const Texte37Schema = z.object({
    "exposant": z.union([z.array(z.union([SupElementSchema, z.number()])), SupElementSchema]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), TexteItaliqueClassSchema, z.string()]).optional(),
    "indice": z.union([z.array(z.number()), z.number()]).optional(),
});
export type Texte37 = z.infer<typeof Texte37Schema>;

export const Texte38Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte38 = z.infer<typeof Texte38Schema>;

export const MischievousOrateurSchema = z.object({
    "nom": z.string(),
    "id": z.number(),
    "qualite": IndecentQualiteSchema,
});
export type MischievousOrateur = z.infer<typeof MischievousOrateurSchema>;

export const Texte39Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(z.union([SupElementSchema, z.number()])), SupElementSchema, z.number()]).optional(),
    "italique": z.union([z.array(z.union([TentacledItaliqueSchema, z.number(), z.string()])), TentacledItaliqueSchema, z.string()]).optional(),
    "indice": z.union([z.array(z.union([z.number(), z.string()])), z.number()]).optional(),
});
export type Texte39 = z.infer<typeof Texte39Schema>;

export const Texte40Schema = z.object({
    "italique": z.union([z.array(z.union([StickyItaliqueSchema, z.string()])), StickyItaliqueSchema, z.string()]),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
});
export type Texte40 = z.infer<typeof Texte40Schema>;

export const Texte41Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.array(z.string()).optional(),
});
export type Texte41 = z.infer<typeof Texte41Schema>;

export const Texte42Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte42 = z.infer<typeof Texte42Schema>;

export const Texte43Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), TexteItaliqueClassSchema, z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte43 = z.infer<typeof Texte43Schema>;

export const Paragraphe44Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": MagentaTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string(),
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe44 = z.infer<typeof Paragraphe44Schema>;

export const Texte44Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "italique": z.union([z.array(z.string()), TexteItaliqueClassSchema, z.string()]).optional(),
});
export type Texte44 = z.infer<typeof Texte44Schema>;

export const Paragraphe46Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte9Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": StickyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe46 = z.infer<typeof Paragraphe46Schema>;

export const Texte45Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.string().optional(),
});
export type Texte45 = z.infer<typeof Texte45Schema>;

export const Texte46Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([TexteItaliqueClassSchema, z.string()])), TentacledItaliqueSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte46 = z.infer<typeof Texte46Schema>;

export const Texte47Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.string().optional(),
});
export type Texte47 = z.infer<typeof Texte47Schema>;

export const Texte48Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte48 = z.infer<typeof Texte48Schema>;

export const Texte49Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([TexteItaliqueClassSchema, z.string()])), CunningItaliqueSchema, z.string()]).optional(),
});
export type Texte49 = z.infer<typeof Texte49Schema>;

export const MagentaItaliqueSchema = z.object({
    "exposant": z.array(SupElementSchema),
    "#text": z.string(),
});
export type MagentaItalique = z.infer<typeof MagentaItaliqueSchema>;

export const Texte51Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "exposant": SupElementSchema.optional(),
});
export type Texte51 = z.infer<typeof Texte51Schema>;

export const Texte52Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([StickyItaliqueSchema, z.string()]).optional(),
    "br": z.array(z.string()).optional(),
});
export type Texte52 = z.infer<typeof Texte52Schema>;

export const Texte53Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), TexteItaliqueClassSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte53 = z.infer<typeof Texte53Schema>;

export const Texte54Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "br": z.string().optional(),
});
export type Texte54 = z.infer<typeof Texte54Schema>;

export const Texte55Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), TexteItaliqueClassSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte55 = z.infer<typeof Texte55Schema>;

export const Texte56Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([TexteItaliqueClassSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte56 = z.infer<typeof Texte56Schema>;

export const Orateurs10Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs10 = z.infer<typeof Orateurs10Schema>;

export const Texte57Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "br": z.string().optional(),
});
export type Texte57 = z.infer<typeof Texte57Schema>;

export const Texte58Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte58 = z.infer<typeof Texte58Schema>;

export const Orateurs11Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs11 = z.infer<typeof Orateurs11Schema>;

export const Texte59Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.array(z.string()).optional(),
    "italique": z.array(z.string()).optional(),
});
export type Texte59 = z.infer<typeof Texte59Schema>;

export const Paragraphe63Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte13Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe63 = z.infer<typeof Paragraphe63Schema>;

export const Texte60Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte60 = z.infer<typeof Texte60Schema>;

export const Texte61Schema = z.object({
    "exposant": SupElementSchema,
    "#text": z.string(),
    "@_stime": z.string(),
});
export type Texte61 = z.infer<typeof Texte61Schema>;

export const Texte62Schema = z.object({
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([ItaliqueClassSchema, z.string()])), TentacledItaliqueSchema, z.string()]).optional(),
});
export type Texte62 = z.infer<typeof Texte62Schema>;

export const Texte63Schema = z.object({
    "br": z.string(),
    "#text": z.string(),
    "@_stime": z.string(),
});
export type Texte63 = z.infer<typeof Texte63Schema>;

export const Paragraphe68Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte9Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": IndigoBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe68 = z.infer<typeof Paragraphe68Schema>;

export const Texte64Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte64 = z.infer<typeof Texte64Schema>;

export const Orateurs12Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), StickyOrateurSchema]),
});
export type Orateurs12 = z.infer<typeof Orateurs12Schema>;

export const Texte65Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([TexteItaliqueClassSchema, z.string()])), TexteItaliqueClassSchema, z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte65 = z.infer<typeof Texte65Schema>;

export const Texte66Schema = z.object({
    "italique": z.array(z.string()),
    "#text": z.string(),
    "@_stime": z.string(),
});
export type Texte66 = z.infer<typeof Texte66Schema>;

export const Texte67Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.array(z.string()).optional(),
});
export type Texte67 = z.infer<typeof Texte67Schema>;

export const Orateurs13Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), StickyOrateurSchema]),
});
export type Orateurs13 = z.infer<typeof Orateurs13Schema>;

export const Texte68Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([StickyItaliqueSchema, z.string()])), IndigoItaliqueSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte68 = z.infer<typeof Texte68Schema>;

export const Texte69Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([TexteItaliqueClassSchema, z.string()]).optional(),
    "br": z.array(z.string()).optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte69 = z.infer<typeof Texte69Schema>;

export const Texte70Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte70 = z.infer<typeof Texte70Schema>;

export const Texte71Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.union([TexteItaliqueClassSchema, z.string()])), TexteItaliqueClassSchema, z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte71 = z.infer<typeof Texte71Schema>;

export const Paragraphe77Schema = z.object({
    "orateurs": z.string(),
    "texte": Texte33Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema,
});
export type Paragraphe77 = z.infer<typeof Paragraphe77Schema>;

export const Texte72Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte72 = z.infer<typeof Texte72Schema>;

export const Texte73Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.array(z.string()).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte73 = z.infer<typeof Texte73Schema>;

export const Texte74Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte74 = z.infer<typeof Texte74Schema>;

export const Texte75Schema = z.object({
    "italique": Italique7Schema,
});
export type Texte75 = z.infer<typeof Texte75Schema>;

export const Texte76Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.string().optional(),
});
export type Texte76 = z.infer<typeof Texte76Schema>;

export const Texte77Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte77 = z.infer<typeof Texte77Schema>;

export const Orateurs14Schema = z.object({
    "orateur": z.union([z.array(StickyOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs14 = z.infer<typeof Orateurs14Schema>;

export const FriskyItaliqueSchema = z.object({
    "br": z.string(),
    "exposant": SupElementSchema.optional(),
    "#text": z.string().optional(),
});
export type FriskyItalique = z.infer<typeof FriskyItaliqueSchema>;

export const Texte79Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.string().optional(),
    "br": z.string().optional(),
});
export type Texte79 = z.infer<typeof Texte79Schema>;

export const Orateurs15Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs15 = z.infer<typeof Orateurs15Schema>;

export const Texte80Schema = z.object({
    "#text": z.union([z.number(), z.string()]).optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([FluffyItaliqueSchema, z.number(), z.string()])), TentacledItaliqueSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "indice": z.number().optional(),
});
export type Texte80 = z.infer<typeof Texte80Schema>;

export const Texte81Schema = z.object({
    "italique": z.union([z.array(z.union([StickyItaliqueSchema, z.number(), z.string()])), TexteItaliqueClassSchema, z.string()]),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.array(z.string()).optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte81 = z.infer<typeof Texte81Schema>;

export const Texte82Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte82 = z.infer<typeof Texte82Schema>;

export const Texte83Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte83 = z.infer<typeof Texte83Schema>;

export const Paragraphe92Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte9Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe92 = z.infer<typeof Paragraphe92Schema>;

export const Orateurs16Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs16 = z.infer<typeof Orateurs16Schema>;

export const MischievousItaliqueSchema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type MischievousItalique = z.infer<typeof MischievousItaliqueSchema>;

export const Texte85Schema = z.object({
    "italique": TexteItaliqueClassSchema.optional(),
    "exposant": z.array(SupElementSchema).optional(),
    "br": z.string().optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
});
export type Texte85 = z.infer<typeof Texte85Schema>;

export const Paragraphe95Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte13Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": StickyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe95 = z.infer<typeof Paragraphe95Schema>;

export const Texte86Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte86 = z.infer<typeof Texte86Schema>;

export const Orateurs17Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), StickyOrateurSchema]),
});
export type Orateurs17 = z.infer<typeof Orateurs17Schema>;

export const Texte87Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), StickyItaliqueSchema, z.string()]).optional(),
});
export type Texte87 = z.infer<typeof Texte87Schema>;

export const Paragraphe100Schema = z.object({
    "orateurs": z.string(),
    "texte": Texte33Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe100 = z.infer<typeof Paragraphe100Schema>;

export const Texte88Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte88 = z.infer<typeof Texte88Schema>;

export const Orateurs18Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs18 = z.infer<typeof Orateurs18Schema>;

export const Texte89Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "exposant": z.array(SupElementSchema).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte89 = z.infer<typeof Texte89Schema>;

export const Texte90Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "br": z.string().optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte90 = z.infer<typeof Texte90Schema>;

export const Paragraphe104Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte59Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": StickyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe104 = z.infer<typeof Paragraphe104Schema>;

export const Texte91Schema = z.object({
    "exposant": z.array(SupElementSchema).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte91 = z.infer<typeof Texte91Schema>;

export const Texte92Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([StickyItaliqueSchema, z.string()])), TexteItaliqueClassSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte92 = z.infer<typeof Texte92Schema>;

export const Orateurs19Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), AmbitiousOrateurSchema]),
});
export type Orateurs19 = z.infer<typeof Orateurs19Schema>;

export const Texte93Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte93 = z.infer<typeof Texte93Schema>;

export const Orateurs20Schema = z.object({
    "orateur": z.union([z.array(StickyOrateurSchema), StickyOrateurSchema]),
});
export type Orateurs20 = z.infer<typeof Orateurs20Schema>;

export const Texte94Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.union([IndigoItaliqueSchema, z.string()])), IndigoItaliqueSchema, z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte94 = z.infer<typeof Texte94Schema>;

export const Paragraphe111Schema = z.object({
    "orateurs": z.string(),
    "texte": Texte33Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema,
});
export type Paragraphe111 = z.infer<typeof Paragraphe111Schema>;

export const Texte95Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.array(z.string()).optional(),
});
export type Texte95 = z.infer<typeof Texte95Schema>;

export const Texte96Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte96 = z.infer<typeof Texte96Schema>;

export const Orateurs21Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs21 = z.infer<typeof Orateurs21Schema>;

export const Texte97Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([AmbitiousItaliqueSchema, z.number(), z.string()])), TentacledItaliqueSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte97 = z.infer<typeof Texte97Schema>;

export const Texte98Schema = z.object({
    "exposant": SupElementSchema,
    "br": z.string(),
    "#text": z.string(),
    "@_stime": z.string(),
});
export type Texte98 = z.infer<typeof Texte98Schema>;

export const Texte99Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte99 = z.infer<typeof Texte99Schema>;

export const Orateurs22Schema = z.object({
    "orateur": z.union([z.array(StickyOrateurSchema), StickyOrateurSchema]),
});
export type Orateurs22 = z.infer<typeof Orateurs22Schema>;

export const Texte100Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte100 = z.infer<typeof Texte100Schema>;

export const Orateurs23Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs23 = z.infer<typeof Orateurs23Schema>;

export const Texte101Schema = z.object({
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([TexteItaliqueClassSchema, z.string()])), HilariousItaliqueSchema, z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte101 = z.infer<typeof Texte101Schema>;

export const Paragraphe122Schema = z.object({
    "orateurs": z.string(),
    "texte": Texte33Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
});
export type Paragraphe122 = z.infer<typeof Paragraphe122Schema>;

export const Texte102Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.string().optional(),
});
export type Texte102 = z.infer<typeof Texte102Schema>;

export const Texte103Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), TexteItaliqueClassSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte103 = z.infer<typeof Texte103Schema>;

export const Orateurs24Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), StickyOrateurSchema]),
});
export type Orateurs24 = z.infer<typeof Orateurs24Schema>;

export const Texte104Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "br": z.array(z.string()).optional(),
});
export type Texte104 = z.infer<typeof Texte104Schema>;

export const Texte105Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte105 = z.infer<typeof Texte105Schema>;

export const BraggadociousItaliqueSchema = z.object({
    "exposant": SupElementSchema,
    "br": z.string(),
    "#text": z.string(),
});
export type BraggadociousItalique = z.infer<typeof BraggadociousItaliqueSchema>;

export const Paragraphe129Schema = z.object({
    "orateurs": z.string(),
    "texte": Texte33Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema,
    "@_valeur": z.string(),
});
export type Paragraphe129 = z.infer<typeof Paragraphe129Schema>;

export const Texte107Schema = z.object({
    "exposant": z.array(SupElementSchema).optional(),
    "#text": z.string(),
    "@_stime": z.string(),
});
export type Texte107 = z.infer<typeof Texte107Schema>;

export const Texte108Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), IndigoItaliqueSchema, z.string()]).optional(),
});
export type Texte108 = z.infer<typeof Texte108Schema>;

export const Texte109Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "br": z.string().optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.array(z.string()).optional(),
});
export type Texte109 = z.infer<typeof Texte109Schema>;

export const Texte110Schema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte110 = z.infer<typeof Texte110Schema>;

export const Texte111Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([ItaliqueClassSchema, z.string()])), TexteItaliqueClassSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type Texte111 = z.infer<typeof Texte111Schema>;

export const Paragraphe136Schema = z.object({
    "orateurs": z.string(),
    "texte": Texte33Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe136 = z.infer<typeof Paragraphe136Schema>;

export const Texte112Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte112 = z.infer<typeof Texte112Schema>;

export const Italique1Schema = z.object({
    "br": z.string(),
});
export type Italique1 = z.infer<typeof Italique1Schema>;

export const Texte114Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.array(z.string()).optional(),
    "br": z.array(z.string()).optional(),
    "exposant": z.array(SupElementSchema).optional(),
});
export type Texte114 = z.infer<typeof Texte114Schema>;

export const Texte115Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte115 = z.infer<typeof Texte115Schema>;

export const Texte116Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.string().optional(),
    "br": z.string().optional(),
});
export type Texte116 = z.infer<typeof Texte116Schema>;

export const Italique2Schema = z.object({
    "exposant": z.string(),
    "#text": TextElementSchema,
});
export type Italique2 = z.infer<typeof Italique2Schema>;

export const Texte118Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.string().optional(),
});
export type Texte118 = z.infer<typeof Texte118Schema>;

export const Texte119Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), ItaliqueClassSchema, z.string()]).optional(),
    "exposant": z.union([SupElementSchema, z.number()]).optional(),
});
export type Texte119 = z.infer<typeof Texte119Schema>;

export const Texte120Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "italique": z.string().optional(),
    "br": z.array(z.string()).optional(),
    "exposant": z.array(SupElementSchema).optional(),
});
export type Texte120 = z.infer<typeof Texte120Schema>;

export const BraggadociousOrateurSchema = z.object({
    "nom": z.string(),
    "id": z.number(),
    "qualite": HilariousQualiteSchema,
});
export type BraggadociousOrateur = z.infer<typeof BraggadociousOrateurSchema>;

export const Texte121Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte121 = z.infer<typeof Texte121Schema>;

export const Orateurs26Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs26 = z.infer<typeof Orateurs26Schema>;

export const Texte122Schema = z.object({
    "#text": z.string(),
    "@_stime": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.string().optional(),
    "exposant": SupElementSchema.optional(),
});
export type Texte122 = z.infer<typeof Texte122Schema>;

export const Paragraphe147Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": MischievousTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe147 = z.infer<typeof Paragraphe147Schema>;

export const Orateurs27Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs27 = z.infer<typeof Orateurs27Schema>;

export const Texte123Schema = z.object({
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "indice": z.number().optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema, z.number()]).optional(),
});
export type Texte123 = z.infer<typeof Texte123Schema>;

export const Orateurs28Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs28 = z.infer<typeof Orateurs28Schema>;

export const Texte124Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.string()), z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "indice": z.union([z.array(z.union([z.number(), z.string()])), z.number()]).optional(),
});
export type Texte124 = z.infer<typeof Texte124Schema>;

export const QuantiemesSchema = z.object({
    "journee": z.string(),
    "session": SessionSchema,
});
export type Quantiemes = z.infer<typeof QuantiemesSchema>;

export const PresidentSeanceElementSchema = z.object({
    "#text": TexteTexteSchema,
    "@_id_syceron": z.string(),
});
export type PresidentSeanceElement = z.infer<typeof PresidentSeanceElementSchema>;

export const LienAdtElementSchema = z.object({
    "#text": z.string(),
    "@_id_syceron": z.string(),
});
export type LienAdtElement = z.infer<typeof LienAdtElementSchema>;

export const FluffyParaSchema = z.object({
    "#text": z.string().optional(),
    "@_id_syceron": z.string(),
});
export type FluffyPara = z.infer<typeof FluffyParaSchema>;

export const PurpleLienAdtSchema = z.object({
    "#text": z.union([z.number(), z.string()]),
    "@_id_syceron": z.string(),
});
export type PurpleLienAdt = z.infer<typeof PurpleLienAdtSchema>;

export const StickyParaSchema = z.object({
    "#text": z.string().optional(),
    "@_id_syceron": z.string().optional(),
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), PurpleLienAdtSchema]).optional(),
});
export type StickyPara = z.infer<typeof StickyParaSchema>;

export const IndigoParaSchema = z.object({
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), PurpleLienAdtSchema]).optional(),
    "#text": z.string().optional(),
    "@_id_syceron": z.string().optional(),
});
export type IndigoPara = z.infer<typeof IndigoParaSchema>;

export const IndecentParaSchema = z.object({
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), PurpleLienAdtSchema]).optional(),
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
});
export type IndecentPara = z.infer<typeof IndecentParaSchema>;

export const PurpleIntituleSchema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string().optional(),
    "italique": z.union([z.array(z.union([ItaliqueClassSchema, z.string()])), ItaliqueClassSchema, Italique8Schema]).optional(),
    "br": z.string().optional(),
});
export type PurpleIntitule = z.infer<typeof PurpleIntituleSchema>;

export const HilariousParaSchema = z.object({
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), PurpleLienAdtSchema]).optional(),
});
export type HilariousPara = z.infer<typeof HilariousParaSchema>;

export const FluffyLienAdtSchema = z.object({
    "#text": z.number(),
    "@_id_syceron": z.string(),
});
export type FluffyLienAdt = z.infer<typeof FluffyLienAdtSchema>;

export const IntituleItaliqueClassSchema = z.object({
    "br": z.string(),
    "#text": TextElementSchema,
});
export type IntituleItaliqueClass = z.infer<typeof IntituleItaliqueClassSchema>;

export const TentacledIntituleSchema = z.object({
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string().optional(),
    "italique": z.union([z.array(z.union([ItaliqueClassSchema, z.string()])), ItaliqueClassSchema, z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type TentacledIntitule = z.infer<typeof TentacledIntituleSchema>;

export const CunningParaSchema = z.object({
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
    "sup": SupElementSchema.optional(),
    "lienAdt": PurpleLienAdtSchema.optional(),
});
export type CunningPara = z.infer<typeof CunningParaSchema>;

export const TentacledLienAdtSchema = z.object({
    "#text": z.union([z.number(), z.string()]).optional(),
    "@_id_syceron": z.string(),
});
export type TentacledLienAdt = z.infer<typeof TentacledLienAdtSchema>;

export const FriskyParaSchema = z.object({
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), PurpleLienAdtSchema]).optional(),
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
});
export type FriskyPara = z.infer<typeof FriskyParaSchema>;

export const Italique3Schema = z.object({
    "br": z.string(),
    "#text": z.string(),
    "exposant": z.string().optional(),
});
export type Italique3 = z.infer<typeof Italique3Schema>;

export const MischievousParaSchema = z.object({
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), PurpleLienAdtSchema]).optional(),
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
});
export type MischievousPara = z.infer<typeof MischievousParaSchema>;

export const BraggadociousParaSchema = z.object({
    "sup": SupElementSchema,
    "lienAdt": FluffyLienAdtSchema,
    "#text": z.string(),
});
export type BraggadociousPara = z.infer<typeof BraggadociousParaSchema>;

export const Italique4Schema = z.object({
    "br": z.string(),
    "#text": Italique8Schema,
});
export type Italique4 = z.infer<typeof Italique4Schema>;

export const Italique5Schema = z.object({
    "br": z.string(),
    "#text": Italique9Schema,
});
export type Italique5 = z.infer<typeof Italique5Schema>;

export const HilariousIntituleSchema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([IntituleItaliqueClassSchema, TextElementSchema]).optional(),
});
export type HilariousIntitule = z.infer<typeof HilariousIntituleSchema>;

export const Sommaire1ParaClassSchema = z.object({
    "@_id_syceron": z.string(),
});
export type Sommaire1ParaClass = z.infer<typeof Sommaire1ParaClassSchema>;

export const AmbitiousTitreStructSchema = z.object({
    "intitule": z.string(),
    "@_id_syceron": z.string(),
});
export type AmbitiousTitreStruct = z.infer<typeof AmbitiousTitreStructSchema>;

export const CunningTitreStructSchema = z.object({
    "intitule": z.string(),
    "sousIntitule": z.number(),
    "@_id_syceron": z.string(),
});
export type CunningTitreStruct = z.infer<typeof CunningTitreStructSchema>;

export const Para1Schema = z.object({
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(FluffyLienAdtSchema), FluffyLienAdtSchema]).optional(),
});
export type Para1 = z.infer<typeof Para1Schema>;

export const Para2Schema = z.object({
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), FluffyLienAdtSchema]).optional(),
});
export type Para2 = z.infer<typeof Para2Schema>;

export const AmbitiousIntituleSchema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": FluffyTextSchema.optional(),
    "italique": TextElementSchema.optional(),
});
export type AmbitiousIntitule = z.infer<typeof AmbitiousIntituleSchema>;

export const CunningIntituleSchema = z.object({
    "italique": z.union([IntituleItaliqueClassSchema, TextElementSchema]),
});
export type CunningIntitule = z.infer<typeof CunningIntituleSchema>;

export const MagentaIntituleSchema = z.object({
    "italique": TextElementSchema,
    "#text": z.string(),
    "exposant": SupElementSchema.optional(),
});
export type MagentaIntitule = z.infer<typeof MagentaIntituleSchema>;

export const Para3Schema = z.object({
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), PurpleLienAdtSchema]).optional(),
});
export type Para3 = z.infer<typeof Para3Schema>;

export const Para4Schema = z.object({
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), PurpleLienAdtSchema]).optional(),
});
export type Para4 = z.infer<typeof Para4Schema>;

export const FriskyIntituleSchema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string().optional(),
    "italique": z.union([z.array(z.union([ItaliqueClassSchema, z.string()])), ItaliqueClassSchema, Italique8Schema]).optional(),
});
export type FriskyIntitule = z.infer<typeof FriskyIntituleSchema>;

export const TitreStruct1Schema = z.object({
    "intitule": CunningIntituleSchema,
    "@_id_syceron": z.string(),
});
export type TitreStruct1 = z.infer<typeof TitreStruct1Schema>;

export const MischievousIntituleSchema = z.object({
    "exposant": SupElementSchema.optional(),
    "#text": z.string(),
    "italique": IntituleItaliqueClassSchema.optional(),
});
export type MischievousIntitule = z.infer<typeof MischievousIntituleSchema>;

export const Para5Schema = z.object({
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), PurpleLienAdtSchema]).optional(),
});
export type Para5 = z.infer<typeof Para5Schema>;

export const Para6Schema = z.object({
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), PurpleLienAdtSchema]).optional(),
});
export type Para6 = z.infer<typeof Para6Schema>;

export const Italique6Schema = z.object({
    "br": z.string(),
    "#text": Italique10Schema,
});
export type Italique6 = z.infer<typeof Italique6Schema>;

export const TitreStruct4Schema = z.object({
    "intitule": CunningIntituleSchema,
    "@_id_syceron": z.string(),
});
export type TitreStruct4 = z.infer<typeof TitreStruct4Schema>;

export const XmlSchema = z.object({
    "@_version": z.string(),
    "@_encoding": EncodingSchema,
});
export type Xml = z.infer<typeof XmlSchema>;

export const PurpleOrateursSchema = z.object({
    "orateur": PurpleOrateurSchema,
});
export type PurpleOrateurs = z.infer<typeof PurpleOrateursSchema>;

export const PurpleTexteSchema = z.object({
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([ItaliqueClassSchema, z.string()])), PurpleItaliqueSchema, z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
});
export type PurpleTexte = z.infer<typeof PurpleTexteSchema>;

export const FluffyOrateursSchema = z.object({
    "orateur": FluffyOrateurSchema,
});
export type FluffyOrateurs = z.infer<typeof FluffyOrateursSchema>;

export const TentacledOrateursSchema = z.object({
    "orateur": TentacledOrateurSchema,
});
export type TentacledOrateurs = z.infer<typeof TentacledOrateursSchema>;

export const TentacledParagrapheSchema = z.object({
    "orateurs": z.string(),
    "texte": TentacledTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type TentacledParagraphe = z.infer<typeof TentacledParagrapheSchema>;

export const StickyParagrapheSchema = z.object({
    "orateurs": z.union([FluffyOrateursSchema, z.string()]),
    "texte": StickyTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type StickyParagraphe = z.infer<typeof StickyParagrapheSchema>;

export const ChangementPresidenceElementSchema = z.object({
    "orateurs": z.string(),
    "texte": z.union([HilariousTexteSchema, TexteTexteSchema]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type ChangementPresidenceElement = z.infer<typeof ChangementPresidenceElementSchema>;

export const StickyOrateursSchema = z.object({
    "orateur": StickyOrateurSchema,
});
export type StickyOrateurs = z.infer<typeof StickyOrateursSchema>;

export const IndigoOrateursSchema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), IndecentOrateurSchema]),
});
export type IndigoOrateurs = z.infer<typeof IndigoOrateursSchema>;

export const HilariousParagrapheSchema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": MagentaTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type HilariousParagraphe = z.infer<typeof HilariousParagrapheSchema>;

export const AmbitiousParagrapheSchema = z.object({
    "orateurs": z.union([HilariousOrateursSchema, z.string()]),
    "texte": FriskyTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": ValeurSchema,
    "@_bibard": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type AmbitiousParagraphe = z.infer<typeof AmbitiousParagrapheSchema>;

export const CunningParagrapheSchema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": MischievousTexteSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_code_style": FluffyCodeStyleSchema,
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_id_preparation": z.string(),
    "@_id_syceron": z.string(),
    "@_ordinal_prise": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_roledebat": RoledebatSchema,
    "@_sommaire": z.string(),
    "@_valeur": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_bibard": z.string().optional(),
});
export type CunningParagraphe = z.infer<typeof CunningParagrapheSchema>;

export const MagentaParagrapheSchema = z.object({
    "orateurs": z.union([FluffyOrateursSchema, z.string()]),
    "texte": BraggadociousTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type MagentaParagraphe = z.infer<typeof MagentaParagrapheSchema>;

export const TentacledPointSchema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(FriskyParagrapheSchema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type TentacledPoint = z.infer<typeof TentacledPointSchema>;

export const AmbitiousOrateursSchema = z.object({
    "orateur": z.union([z.array(HilariousOrateurSchema), IndigoOrateurSchema]),
});
export type AmbitiousOrateurs = z.infer<typeof AmbitiousOrateursSchema>;

export const BraggadociousParagrapheSchema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte2Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type BraggadociousParagraphe = z.infer<typeof BraggadociousParagrapheSchema>;

export const Paragraphe1Schema = z.object({
    "orateurs": z.union([CunningOrateursSchema, z.string()]),
    "texte": z.union([Texte3Schema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": IndigoCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe1 = z.infer<typeof Paragraphe1Schema>;

export const Paragraphe2Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte4Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": z.string(),
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe2 = z.infer<typeof Paragraphe2Schema>;

export const Texte5Schema = z.object({
    "#text": z.union([z.number(), z.string()]).optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([FluffyItaliqueSchema, z.number(), z.string()])), TentacledItaliqueSchema, z.number(), z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "exposant": z.union([z.array(z.union([SupElementSchema, z.number()])), SupElementSchema, z.number()]).optional(),
    "indice": z.union([z.array(z.union([z.number(), z.string()])), z.number(), z.string()]).optional(),
});
export type Texte5 = z.infer<typeof Texte5Schema>;

export const Texte6Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.union([StickyItaliqueSchema, z.number(), z.string()])), TentacledItaliqueSchema, z.string()]).optional(),
    "indice": z.string().optional(),
});
export type Texte6 = z.infer<typeof Texte6Schema>;

export const FriskyOrateursSchema = z.object({
    "orateur": AmbitiousOrateurSchema,
});
export type FriskyOrateurs = z.infer<typeof FriskyOrateursSchema>;

export const MischievousOrateursSchema = z.object({
    "orateur": z.union([z.array(CunningOrateurSchema), IndigoOrateurSchema]),
});
export type MischievousOrateurs = z.infer<typeof MischievousOrateursSchema>;

export const Texte7Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "exposant": SupElementSchema.optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.union([TexteItaliqueClassSchema, z.string()])), IndigoItaliqueSchema, z.string()]).optional(),
});
export type Texte7 = z.infer<typeof Texte7Schema>;

export const Paragraphe7Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte8Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": PurpleBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe7 = z.infer<typeof Paragraphe7Schema>;

export const Paragraphe8Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte9Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": PurpleBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe8 = z.infer<typeof Paragraphe8Schema>;

export const Paragraphe9Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte10Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": PurpleBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe9 = z.infer<typeof Paragraphe9Schema>;

export const Paragraphe10Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte11Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_bibard": PurpleBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe10 = z.infer<typeof Paragraphe10Schema>;

export const Paragraphe11Schema = z.object({
    "orateurs": BraggadociousOrateursSchema,
    "texte": z.union([Texte12Schema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe11 = z.infer<typeof Paragraphe11Schema>;

export const Paragraphe12Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte13Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe12 = z.infer<typeof Paragraphe12Schema>;

export const Orateurs1Schema = z.object({
    "orateur": z.union([z.array(IndigoOrateurSchema), MagentaOrateurSchema]),
});
export type Orateurs1 = z.infer<typeof Orateurs1Schema>;

export const Texte14Schema = z.object({
    "exposant": z.union([z.array(z.union([SupElementSchema, z.number()])), SupElementSchema, z.number()]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.union([IndecentItaliqueSchema, z.number(), z.string()])), HilariousItaliqueSchema, z.number(), z.string()]).optional(),
    "indice": z.union([z.array(z.union([z.number(), z.string()])), z.number(), z.string()]).optional(),
});
export type Texte14 = z.infer<typeof Texte14Schema>;

export const Paragraphe14Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte15Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema,
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe14 = z.infer<typeof Paragraphe14Schema>;

export const Texte16Schema = z.object({
    "#text": z.union([z.number(), z.string()]).optional(),
    "@_stime": z.string().optional(),
    "exposant": z.union([z.array(z.union([SupElementSchema, z.number()])), SupElementSchema, z.number()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.union([TentacledItaliqueSchema, z.number(), z.string()])), AmbitiousItaliqueSchema, z.number(), z.string()]).optional(),
    "indice": z.union([z.array(z.number()), z.number(), z.string()]).optional(),
});
export type Texte16 = z.infer<typeof Texte16Schema>;

export const Texte17Schema = z.object({
    "italique": z.union([z.array(z.union([CunningItaliqueSchema, z.string()])), CunningItaliqueSchema, z.string()]).optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
});
export type Texte17 = z.infer<typeof Texte17Schema>;

export const Paragraphe17Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte18Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe17 = z.infer<typeof Paragraphe17Schema>;

export const Paragraphe18Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte19Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string(),
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
});
export type Paragraphe18 = z.infer<typeof Paragraphe18Schema>;

export const Paragraphe19Schema = z.object({
    "orateurs": Orateurs3Schema,
    "texte": z.union([Texte20Schema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe19 = z.infer<typeof Paragraphe19Schema>;

export const Paragraphe20Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte21Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_bibard": z.string(),
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe20 = z.infer<typeof Paragraphe20Schema>;

export const Paragraphe21Schema = z.object({
    "orateurs": z.union([Orateurs4Schema, z.string()]),
    "texte": Texte22Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe21 = z.infer<typeof Paragraphe21Schema>;

export const Paragraphe22Schema = z.object({
    "orateurs": z.union([FluffyOrateursSchema, z.string()]),
    "texte": Texte23Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe22 = z.infer<typeof Paragraphe22Schema>;

export const Paragraphe23Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte24Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": FluffyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe23 = z.infer<typeof Paragraphe23Schema>;

export const Paragraphe24Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte25Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": FluffyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe24 = z.infer<typeof Paragraphe24Schema>;

export const Orateurs5Schema = z.object({
    "orateur": FriskyOrateurSchema,
});
export type Orateurs5 = z.infer<typeof Orateurs5Schema>;

export const Paragraphe26Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte27Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe26 = z.infer<typeof Paragraphe26Schema>;

export const Paragraphe27Schema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": Texte28Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": z.string().optional(),
});
export type Paragraphe27 = z.infer<typeof Paragraphe27Schema>;

export const Paragraphe28Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte9Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe28 = z.infer<typeof Paragraphe28Schema>;

export const Paragraphe29Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte29Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe29 = z.infer<typeof Paragraphe29Schema>;

export const Paragraphe30Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": MischievousTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe30 = z.infer<typeof Paragraphe30Schema>;

export const Paragraphe31Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": z.union([Texte30Schema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe31 = z.infer<typeof Paragraphe31Schema>;

export const Paragraphe32Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte31Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string(),
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "@_roledebat": RoledebatSchema,
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe32 = z.infer<typeof Paragraphe32Schema>;

export const Paragraphe33Schema = z.object({
    "orateurs": z.union([Orateurs6Schema, z.string()]),
    "texte": z.union([Texte32Schema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe33 = z.infer<typeof Paragraphe33Schema>;

export const Paragraphe34Schema = z.object({
    "orateurs": z.string(),
    "texte": Texte33Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe34 = z.infer<typeof Paragraphe34Schema>;

export const Paragraphe35Schema = z.object({
    "orateurs": z.union([Orateurs7Schema, z.string()]),
    "texte": Texte34Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe35 = z.infer<typeof Paragraphe35Schema>;

export const Paragraphe36Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte35Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe36 = z.infer<typeof Paragraphe36Schema>;

export const AmbitiousChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": Texte36Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_nivpoint": z.string().optional(),
});
export type AmbitiousChangementPresidence = z.infer<typeof AmbitiousChangementPresidenceSchema>;

export const Paragraphe37Schema = z.object({
    "orateurs": z.union([Orateurs8Schema, z.string()]),
    "texte": Texte37Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_decision": z.string().optional(),
});
export type Paragraphe37 = z.infer<typeof Paragraphe37Schema>;

export const Paragraphe38Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte38Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
    "@_type_debat": TypeDebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe38 = z.infer<typeof Paragraphe38Schema>;

export const Orateurs9Schema = z.object({
    "orateur": z.union([z.array(MischievousOrateurSchema), IndigoOrateurSchema]),
});
export type Orateurs9 = z.infer<typeof Orateurs9Schema>;

export const Paragraphe40Schema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": Texte40Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe40 = z.infer<typeof Paragraphe40Schema>;

export const Paragraphe41Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte41Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe41 = z.infer<typeof Paragraphe41Schema>;

export const Paragraphe42Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte42Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe42 = z.infer<typeof Paragraphe42Schema>;

export const Paragraphe43Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte43Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema.optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe43 = z.infer<typeof Paragraphe43Schema>;

export const InterExtraction7Schema = z.object({
    "paragraphe": z.array(Paragraphe44Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction7 = z.infer<typeof InterExtraction7Schema>;

export const Paragraphe45Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte44Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe45 = z.infer<typeof Paragraphe45Schema>;

export const InterExtraction8Schema = z.object({
    "paragraphe": z.array(Paragraphe46Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction8 = z.infer<typeof InterExtraction8Schema>;

export const Paragraphe47Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte45Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe47 = z.infer<typeof Paragraphe47Schema>;

export const Paragraphe48Schema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": Texte46Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe48 = z.infer<typeof Paragraphe48Schema>;

export const Paragraphe49Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte47Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe49 = z.infer<typeof Paragraphe49Schema>;

export const Paragraphe50Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte48Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe50 = z.infer<typeof Paragraphe50Schema>;

export const Paragraphe51Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte31Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe51 = z.infer<typeof Paragraphe51Schema>;

export const Paragraphe52Schema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": Texte49Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe52 = z.infer<typeof Paragraphe52Schema>;

export const Texte50Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "br": z.string().optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([MagentaItaliqueSchema, z.number(), z.string()])), StickyItaliqueSchema]).optional(),
});
export type Texte50 = z.infer<typeof Texte50Schema>;

export const Paragraphe54Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte51Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": TentacledBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe54 = z.infer<typeof Paragraphe54Schema>;

export const Paragraphe55Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte52Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema.optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe55 = z.infer<typeof Paragraphe55Schema>;

export const Paragraphe56Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte53Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe56 = z.infer<typeof Paragraphe56Schema>;

export const Paragraphe57Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte54Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe57 = z.infer<typeof Paragraphe57Schema>;

export const Paragraphe58Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte55Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": z.string().optional(),
});
export type Paragraphe58 = z.infer<typeof Paragraphe58Schema>;

export const Paragraphe59Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte56Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe59 = z.infer<typeof Paragraphe59Schema>;

export const Paragraphe60Schema = z.object({
    "orateurs": z.union([Orateurs10Schema, z.string()]),
    "texte": Texte57Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe60 = z.infer<typeof Paragraphe60Schema>;

export const Paragraphe61Schema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": Texte58Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe61 = z.infer<typeof Paragraphe61Schema>;

export const Paragraphe62Schema = z.object({
    "orateurs": Orateurs11Schema,
    "texte": Texte59Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe62 = z.infer<typeof Paragraphe62Schema>;

export const InterExtraction15Schema = z.object({
    "paragraphe": z.array(Paragraphe63Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction15 = z.infer<typeof InterExtraction15Schema>;

export const Paragraphe64Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte60Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string(),
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe64 = z.infer<typeof Paragraphe64Schema>;

export const Paragraphe65Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte61Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe65 = z.infer<typeof Paragraphe65Schema>;

export const Paragraphe66Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte62Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe66 = z.infer<typeof Paragraphe66Schema>;

export const Paragraphe67Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte63Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe67 = z.infer<typeof Paragraphe67Schema>;

export const InterExtraction17Schema = z.object({
    "paragraphe": z.array(Paragraphe68Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction17 = z.infer<typeof InterExtraction17Schema>;

export const Paragraphe69Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte64Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": IndigoBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe69 = z.infer<typeof Paragraphe69Schema>;

export const Paragraphe70Schema = z.object({
    "orateurs": z.union([Orateurs12Schema, z.string()]),
    "texte": Texte65Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema.optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe70 = z.infer<typeof Paragraphe70Schema>;

export const Paragraphe71Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte66Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe71 = z.infer<typeof Paragraphe71Schema>;

export const Paragraphe72Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte67Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": TentacledBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe72 = z.infer<typeof Paragraphe72Schema>;

export const Paragraphe73Schema = z.object({
    "orateurs": z.union([Orateurs13Schema, z.string()]),
    "texte": Texte68Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe73 = z.infer<typeof Paragraphe73Schema>;

export const Paragraphe74Schema = z.object({
    "orateurs": z.union([FluffyOrateursSchema, z.string()]),
    "texte": Texte69Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe74 = z.infer<typeof Paragraphe74Schema>;

export const Paragraphe75Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte70Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": IndecentBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe75 = z.infer<typeof Paragraphe75Schema>;

export const Paragraphe76Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte71Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema.optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": IndecentBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe76 = z.infer<typeof Paragraphe76Schema>;

export const Paragraphe78Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte72Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": IndecentBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe78 = z.infer<typeof Paragraphe78Schema>;

export const Paragraphe79Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte61Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": IndecentBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe79 = z.infer<typeof Paragraphe79Schema>;

export const Paragraphe80Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte73Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe80 = z.infer<typeof Paragraphe80Schema>;

export const Paragraphe81Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte74Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe81 = z.infer<typeof Paragraphe81Schema>;

export const Paragraphe82Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte76Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe82 = z.infer<typeof Paragraphe82Schema>;

export const Paragraphe83Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte77Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe83 = z.infer<typeof Paragraphe83Schema>;

export const Paragraphe84Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte51Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe84 = z.infer<typeof Paragraphe84Schema>;

export const Paragraphe85Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": MischievousTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe85 = z.infer<typeof Paragraphe85Schema>;

export const Texte78Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "italique": z.union([z.array(z.union([FriskyItaliqueSchema, z.string()])), z.string()]).optional(),
    "indice": z.array(z.union([z.number(), z.string()])).optional(),
});
export type Texte78 = z.infer<typeof Texte78Schema>;

export const Paragraphe87Schema = z.object({
    "orateurs": z.union([FluffyOrateursSchema, z.string()]),
    "texte": Texte79Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe87 = z.infer<typeof Paragraphe87Schema>;

export const Paragraphe88Schema = z.object({
    "orateurs": z.union([Orateurs15Schema, z.string()]),
    "texte": z.union([Texte80Schema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe88 = z.infer<typeof Paragraphe88Schema>;

export const Paragraphe89Schema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": Texte81Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
});
export type Paragraphe89 = z.infer<typeof Paragraphe89Schema>;

export const Paragraphe90Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte82Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe90 = z.infer<typeof Paragraphe90Schema>;

export const Paragraphe91Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte83Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe91 = z.infer<typeof Paragraphe91Schema>;

export const Texte84Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "italique": z.union([z.array(z.union([MischievousItaliqueSchema, z.number(), z.string()])), TentacledItaliqueSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
    "indice": z.number().optional(),
});
export type Texte84 = z.infer<typeof Texte84Schema>;

export const Paragraphe94Schema = z.object({
    "orateurs": z.union([FluffyOrateursSchema, z.string()]),
    "texte": Texte85Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema.optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe94 = z.infer<typeof Paragraphe94Schema>;

export const Paragraphe96Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": MischievousTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe96 = z.infer<typeof Paragraphe96Schema>;

export const Paragraphe97Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte86Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": StickyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe97 = z.infer<typeof Paragraphe97Schema>;

export const Paragraphe98Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte61Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": StickyBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe98 = z.infer<typeof Paragraphe98Schema>;

export const Paragraphe99Schema = z.object({
    "orateurs": z.union([Orateurs17Schema, z.string()]),
    "texte": Texte87Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": StickyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe99 = z.infer<typeof Paragraphe99Schema>;

export const Paragraphe101Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte88Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": StickyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe101 = z.infer<typeof Paragraphe101Schema>;

export const Paragraphe102Schema = z.object({
    "orateurs": Orateurs18Schema,
    "texte": Texte89Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": StickyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe102 = z.infer<typeof Paragraphe102Schema>;

export const Paragraphe103Schema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": Texte90Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": StickyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe103 = z.infer<typeof Paragraphe103Schema>;

export const InterExtraction30Schema = z.object({
    "paragraphe": z.array(Paragraphe104Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction30 = z.infer<typeof InterExtraction30Schema>;

export const Paragraphe105Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte91Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": StickyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe105 = z.infer<typeof Paragraphe105Schema>;

export const Paragraphe106Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": MischievousTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe106 = z.infer<typeof Paragraphe106Schema>;

export const Paragraphe107Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte92Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": IndecentBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe107 = z.infer<typeof Paragraphe107Schema>;

export const Paragraphe108Schema = z.object({
    "orateurs": Orateurs19Schema,
    "texte": Texte93Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": HilariousBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe108 = z.infer<typeof Paragraphe108Schema>;

export const Paragraphe109Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte61Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": IndecentBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe109 = z.infer<typeof Paragraphe109Schema>;

export const Paragraphe110Schema = z.object({
    "orateurs": z.union([Orateurs20Schema, z.string()]),
    "texte": Texte94Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema.optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": IndecentBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe110 = z.infer<typeof Paragraphe110Schema>;

export const Paragraphe112Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte90Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe112 = z.infer<typeof Paragraphe112Schema>;

export const Paragraphe113Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": MischievousTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe113 = z.infer<typeof Paragraphe113Schema>;

export const Paragraphe114Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte95Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe114 = z.infer<typeof Paragraphe114Schema>;

export const Paragraphe115Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte96Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe115 = z.infer<typeof Paragraphe115Schema>;

export const Paragraphe116Schema = z.object({
    "orateurs": z.union([Orateurs21Schema, z.string()]),
    "texte": Texte97Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe116 = z.infer<typeof Paragraphe116Schema>;

export const Paragraphe117Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte98Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe117 = z.infer<typeof Paragraphe117Schema>;

export const Paragraphe118Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte99Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": HilariousBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe118 = z.infer<typeof Paragraphe118Schema>;

export const Paragraphe119Schema = z.object({
    "orateurs": Orateurs22Schema,
    "texte": Texte100Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe119 = z.infer<typeof Paragraphe119Schema>;

export const Paragraphe120Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte61Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe120 = z.infer<typeof Paragraphe120Schema>;

export const Paragraphe121Schema = z.object({
    "orateurs": z.union([Orateurs23Schema, z.string()]),
    "texte": Texte101Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe121 = z.infer<typeof Paragraphe121Schema>;

export const Paragraphe123Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte102Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": AmbitiousBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe123 = z.infer<typeof Paragraphe123Schema>;

export const Paragraphe124Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte103Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_decision": z.string().optional(),
});
export type Paragraphe124 = z.infer<typeof Paragraphe124Schema>;

export const Paragraphe125Schema = z.object({
    "orateurs": Orateurs24Schema,
    "texte": Texte104Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_bibard": AmbitiousBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe125 = z.infer<typeof Paragraphe125Schema>;

export const Paragraphe126Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte105Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_bibard": AmbitiousBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe126 = z.infer<typeof Paragraphe126Schema>;

export const Paragraphe127Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": Texte61Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema,
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe127 = z.infer<typeof Paragraphe127Schema>;

export const Texte106Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "exposant": SupElementSchema.optional(),
    "italique": z.union([z.array(z.union([BraggadociousItaliqueSchema, z.string()])), TexteItaliqueClassSchema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte106 = z.infer<typeof Texte106Schema>;

export const Paragraphe130Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte107Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema,
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe130 = z.infer<typeof Paragraphe130Schema>;

export const Paragraphe131Schema = z.object({
    "orateurs": z.union([FriskyOrateursSchema, z.string()]),
    "texte": Texte108Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema,
    "@_valeur": z.string(),
    "@_decision": DecisionSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe131 = z.infer<typeof Paragraphe131Schema>;

export const Paragraphe132Schema = z.object({
    "orateurs": FluffyOrateursSchema,
    "texte": MischievousTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema,
});
export type Paragraphe132 = z.infer<typeof Paragraphe132Schema>;

export const Paragraphe133Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte109Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe133 = z.infer<typeof Paragraphe133Schema>;

export const Paragraphe134Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte110Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe134 = z.infer<typeof Paragraphe134Schema>;

export const Paragraphe135Schema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": Texte111Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": z.string().optional(),
});
export type Paragraphe135 = z.infer<typeof Paragraphe135Schema>;

export const Paragraphe137Schema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": Texte112Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe137 = z.infer<typeof Paragraphe137Schema>;

export const Texte113Schema = z.object({
    "#text": z.string().optional(),
    "@_stime": z.string().optional(),
    "italique": z.union([z.array(z.union([Italique1Schema, z.string()])), z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte113 = z.infer<typeof Texte113Schema>;

export const Paragraphe139Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte114Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe139 = z.infer<typeof Paragraphe139Schema>;

export const Paragraphe140Schema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": Texte115Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe140 = z.infer<typeof Paragraphe140Schema>;

export const Paragraphe141Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte116Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe141 = z.infer<typeof Paragraphe141Schema>;

export const Texte117Schema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "#text": z.string().optional(),
    "italique": z.union([z.array(z.string()), Italique2Schema, z.string()]).optional(),
    "br": z.union([z.array(z.string()), z.string()]).optional(),
});
export type Texte117 = z.infer<typeof Texte117Schema>;

export const Paragraphe142Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte118Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe142 = z.infer<typeof Paragraphe142Schema>;

export const Paragraphe143Schema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": Texte119Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe143 = z.infer<typeof Paragraphe143Schema>;

export const Paragraphe144Schema = z.object({
    "orateurs": IndecentOrateursSchema,
    "texte": Texte120Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe144 = z.infer<typeof Paragraphe144Schema>;

export const Orateurs25Schema = z.object({
    "orateur": z.union([z.array(StickyOrateurSchema), BraggadociousOrateurSchema]),
});
export type Orateurs25 = z.infer<typeof Orateurs25Schema>;

export const Paragraphe146Schema = z.object({
    "orateurs": Orateurs26Schema,
    "texte": Texte122Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe146 = z.infer<typeof Paragraphe146Schema>;

export const InterExtraction47Schema = z.object({
    "paragraphe": z.array(Paragraphe147Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction47 = z.infer<typeof InterExtraction47Schema>;

export const Paragraphe148Schema = z.object({
    "orateurs": z.union([Orateurs27Schema, z.string()]),
    "texte": Texte123Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": z.string().optional(),
});
export type Paragraphe148 = z.infer<typeof Paragraphe148Schema>;

export const Paragraphe149Schema = z.object({
    "orateurs": z.union([Orateurs28Schema, z.string()]),
    "texte": Texte124Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": z.string().optional(),
});
export type Paragraphe149 = z.infer<typeof Paragraphe149Schema>;

export const PurpleParaSchema = z.object({
    "@_id_syceron": z.string().optional(),
    "#text": z.string().optional(),
    "sup": SupElementSchema.optional(),
    "lienAdt": LienAdtElementSchema.optional(),
});
export type PurplePara = z.infer<typeof PurpleParaSchema>;

export const TentacledParaSchema = z.object({
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), PurpleLienAdtSchema]).optional(),
});
export type TentacledPara = z.infer<typeof TentacledParaSchema>;

export const PurpleTitreStructSchema = z.object({
    "intitule": z.union([PurpleIntituleSchema, z.string()]),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type PurpleTitreStruct = z.infer<typeof PurpleTitreStructSchema>;

export const AmbitiousParaSchema = z.object({
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(PurpleLienAdtSchema), FluffyLienAdtSchema]).optional(),
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
});
export type AmbitiousPara = z.infer<typeof AmbitiousParaSchema>;

export const FluffyIntituleSchema = z.object({
    "italique": z.union([z.array(TextElementSchema), IntituleItaliqueClassSchema, TextElementSchema]).optional(),
    "exposant": SupElementSchema.optional(),
    "#text": z.string().optional(),
    "br": z.string().optional(),
});
export type FluffyIntitule = z.infer<typeof FluffyIntituleSchema>;

export const TentacledTitreStructSchema = z.object({
    "intitule": z.union([TentacledIntituleSchema, z.string()]),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type TentacledTitreStruct = z.infer<typeof TentacledTitreStructSchema>;

export const MagentaParaSchema = z.object({
    "sup": SupElementSchema.optional(),
    "lienAdt": z.union([z.array(TentacledLienAdtSchema), PurpleLienAdtSchema]).optional(),
    "#text": z.string(),
    "@_id_syceron": z.string().optional(),
});
export type MagentaPara = z.infer<typeof MagentaParaSchema>;

export const StickyIntituleSchema = z.object({
    "exposant": z.union([z.array(SupElementSchema), SupElementSchema]).optional(),
    "italique": z.union([z.array(z.union([ItaliqueClassSchema, z.string()])), Italique3Schema, z.string()]).optional(),
    "#text": z.string().optional(),
    "br": z.string().optional(),
});
export type StickyIntitule = z.infer<typeof StickyIntituleSchema>;

export const IndigoIntituleSchema = z.object({
    "italique": z.union([Italique4Schema, TextElementSchema]).optional(),
    "#text": z.string().optional(),
    "exposant": SupElementSchema.optional(),
});
export type IndigoIntitule = z.infer<typeof IndigoIntituleSchema>;

export const IndecentIntituleSchema = z.object({
    "italique": z.union([Italique5Schema, Italique9Schema]).optional(),
    "#text": PurpleTextSchema.optional(),
    "br": z.string().optional(),
});
export type IndecentIntitule = z.infer<typeof IndecentIntituleSchema>;

export const HilariousTitreStructSchema = z.object({
    "intitule": z.union([HilariousIntituleSchema, z.string()]),
    "sousIntitule": z.number().optional(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type HilariousTitreStruct = z.infer<typeof HilariousTitreStructSchema>;

export const Sommaire1Sommaire2ClassSchema = z.object({
    "titreStruct": AmbitiousTitreStructSchema,
    "para": z.array(LienAdtElementSchema),
});
export type Sommaire1Sommaire2Class = z.infer<typeof Sommaire1Sommaire2ClassSchema>;

export const MagentaTitreStructSchema = z.object({
    "intitule": z.union([AmbitiousIntituleSchema, z.string()]),
    "@_id_syceron": z.string(),
});
export type MagentaTitreStruct = z.infer<typeof MagentaTitreStructSchema>;

export const FriskyTitreStructSchema = z.object({
    "intitule": CunningIntituleSchema,
    "@_id_syceron": z.string(),
});
export type FriskyTitreStruct = z.infer<typeof FriskyTitreStructSchema>;

export const MischievousTitreStructSchema = z.object({
    "intitule": z.union([MagentaIntituleSchema, z.string()]),
    "@_id_syceron": z.string(),
});
export type MischievousTitreStruct = z.infer<typeof MischievousTitreStructSchema>;

export const BraggadociousTitreStructSchema = z.object({
    "intitule": z.union([FriskyIntituleSchema, z.string()]),
    "@_id_syceron": z.string(),
});
export type BraggadociousTitreStruct = z.infer<typeof BraggadociousTitreStructSchema>;

export const AmbitiousSommaire3Schema = z.object({
    "titreStruct": TitreStruct1Schema,
    "presidentSeance": PresidentSeanceElementSchema.optional(),
});
export type AmbitiousSommaire3 = z.infer<typeof AmbitiousSommaire3Schema>;

export const TitreStruct2Schema = z.object({
    "intitule": z.union([MischievousIntituleSchema, z.string()]),
    "@_id_syceron": z.string(),
});
export type TitreStruct2 = z.infer<typeof TitreStruct2Schema>;

export const BraggadociousIntituleSchema = z.object({
    "italique": z.union([z.array(z.union([ItaliqueClassSchema, z.string()])), Italique6Schema, Italique10Schema]),
    "#text": z.string().optional(),
    "exposant": SupElementSchema.optional(),
});
export type BraggadociousIntitule = z.infer<typeof BraggadociousIntituleSchema>;

export const MagentaSommaire3Schema = z.object({
    "titreStruct": TitreStruct4Schema,
    "para": z.union([z.array(LienAdtElementSchema), LienAdtElementSchema]).optional(),
    "presidentSeance": PresidentSeanceElementSchema.optional(),
});
export type MagentaSommaire3 = z.infer<typeof MagentaSommaire3Schema>;

export const PurpleParagrapheSchema = z.object({
    "orateurs": z.union([PurpleOrateursSchema, z.string()]),
    "texte": z.union([PurpleTexteSchema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": PurpleCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type PurpleParagraphe = z.infer<typeof PurpleParagrapheSchema>;

export const FluffyParagrapheSchema = z.object({
    "orateurs": z.union([TentacledOrateursSchema, z.string()]),
    "texte": z.union([FluffyTexteSchema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type FluffyParagraphe = z.infer<typeof FluffyParagrapheSchema>;

export const OuvertureSeancePointSchema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(StickyParagrapheSchema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type OuvertureSeancePoint = z.infer<typeof OuvertureSeancePointSchema>;

export const IndigoParagrapheSchema = z.object({
    "orateurs": StickyOrateursSchema,
    "texte": AmbitiousTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type IndigoParagraphe = z.infer<typeof IndigoParagrapheSchema>;

export const IndecentParagrapheSchema = z.object({
    "orateurs": IndigoOrateursSchema,
    "texte": CunningTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type IndecentParagraphe = z.infer<typeof IndecentParagrapheSchema>;

export const FluffyInterExtractionSchema = z.object({
    "paragraphe": z.array(HilariousParagrapheSchema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type FluffyInterExtraction = z.infer<typeof FluffyInterExtractionSchema>;

export const FluffyPointSchema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(MagentaParagrapheSchema),
    "point": TentacledPointSchema,
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type FluffyPoint = z.infer<typeof FluffyPointSchema>;

export const MischievousParagrapheSchema = z.object({
    "orateurs": AmbitiousOrateursSchema,
    "texte": z.union([Texte1Schema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": IndigoCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type MischievousParagraphe = z.infer<typeof MischievousParagrapheSchema>;

export const StickyInterExtractionSchema = z.object({
    "paragraphe": z.union([z.array(Paragraphe1Schema), Paragraphe2Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": z.string().optional(),
    "changementPresidence": TentacledChangementPresidenceSchema.optional(),
});
export type StickyInterExtraction = z.infer<typeof StickyInterExtractionSchema>;

export const Paragraphe3Schema = z.object({
    "orateurs": z.union([MagentaOrateursSchema, z.string()]),
    "texte": z.union([Texte5Schema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": PurpleCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe3 = z.infer<typeof Paragraphe3Schema>;

export const Paragraphe4Schema = z.object({
    "orateurs": z.union([FluffyOrateursSchema, z.string()]),
    "texte": z.union([Texte6Schema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": IndecentCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": ArtSchema.optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe4 = z.infer<typeof Paragraphe4Schema>;

export const Paragraphe5Schema = z.object({
    "orateurs": FriskyOrateursSchema,
    "texte": MischievousTexteSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": TentacledCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe5 = z.infer<typeof Paragraphe5Schema>;

export const Paragraphe6Schema = z.object({
    "orateurs": z.union([MischievousOrateursSchema, z.string()]),
    "texte": Texte7Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe6 = z.infer<typeof Paragraphe6Schema>;

export const IndecentInterExtractionSchema = z.object({
    "paragraphe": z.array(Paragraphe8Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type IndecentInterExtraction = z.infer<typeof IndecentInterExtractionSchema>;

export const HilariousInterExtractionSchema = z.object({
    "paragraphe": z.array(Paragraphe9Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type HilariousInterExtraction = z.infer<typeof HilariousInterExtractionSchema>;

export const AmbitiousInterExtractionSchema = z.object({
    "paragraphe": z.union([z.array(Paragraphe11Schema), Paragraphe12Schema]),
    "@_nom_orateur": z.string(),
    "@_qualite": z.string().optional(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type AmbitiousInterExtraction = z.infer<typeof AmbitiousInterExtractionSchema>;

export const Paragraphe13Schema = z.object({
    "orateurs": z.union([Orateurs1Schema, z.string()]),
    "texte": z.union([Texte14Schema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe13 = z.infer<typeof Paragraphe13Schema>;

export const Paragraphe15Schema = z.object({
    "orateurs": z.union([Orateurs2Schema, z.string()]),
    "texte": z.union([Texte16Schema, z.string()]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": StickyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe15 = z.infer<typeof Paragraphe15Schema>;

export const Paragraphe16Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte17Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe16 = z.infer<typeof Paragraphe16Schema>;

export const MagentaInterExtractionSchema = z.object({
    "paragraphe": z.union([z.array(Paragraphe17Schema), Paragraphe18Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": z.string().optional(),
});
export type MagentaInterExtraction = z.infer<typeof MagentaInterExtractionSchema>;

export const FriskyInterExtractionSchema = z.object({
    "paragraphe": z.union([z.array(Paragraphe19Schema), Paragraphe20Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": z.string().optional(),
});
export type FriskyInterExtraction = z.infer<typeof FriskyInterExtractionSchema>;

export const MischievousInterExtractionSchema = z.object({
    "paragraphe": z.array(Paragraphe23Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type MischievousInterExtraction = z.infer<typeof MischievousInterExtractionSchema>;

export const Paragraphe25Schema = z.object({
    "orateurs": Orateurs5Schema,
    "texte": Texte26Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string(),
    "@_id_mandat": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe25 = z.infer<typeof Paragraphe25Schema>;

export const HilariousChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": ItaliqueClassSchema,
    "paragraphe": z.union([z.array(Paragraphe27Schema), Paragraphe28Schema]),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type HilariousChangementPresidence = z.infer<typeof HilariousChangementPresidenceSchema>;

export const InterExtraction1Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe29Schema), Paragraphe30Schema]),
    "@_nom_orateur": z.string(),
    "@_qualite": z.string().optional(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction1 = z.infer<typeof InterExtraction1Schema>;

export const InterExtraction2Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe31Schema), Paragraphe32Schema]),
    "@_nom_orateur": z.string(),
    "@_qualite": z.string().optional(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction2 = z.infer<typeof InterExtraction2Schema>;

export const InterExtraction3Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe35Schema), Paragraphe36Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
    "changementPresidence": IndecentChangementPresidenceSchema.optional(),
});
export type InterExtraction3 = z.infer<typeof InterExtraction3Schema>;

export const InterExtraction4Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe37Schema), Paragraphe38Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": z.string().optional(),
    "changementPresidence": AmbitiousChangementPresidenceSchema.optional(),
});
export type InterExtraction4 = z.infer<typeof InterExtraction4Schema>;

export const Paragraphe39Schema = z.object({
    "orateurs": z.union([Orateurs9Schema, z.string()]),
    "texte": Texte39Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Paragraphe39 = z.infer<typeof Paragraphe39Schema>;

export const InterExtraction5Schema = z.object({
    "paragraphe": z.array(Paragraphe41Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction5 = z.infer<typeof InterExtraction5Schema>;

export const InterExtraction6Schema = z.object({
    "paragraphe": z.array(Paragraphe42Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type InterExtraction6 = z.infer<typeof InterExtraction6Schema>;

export const BraggadociousPointSchema = z.object({
    "interExtraction": InterExtraction7Schema.optional(),
    "paragraphe": z.array(Paragraphe45Schema),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema.optional(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "@_code_style": TentacledCodeStyleSchema.optional(),
});
export type BraggadociousPoint = z.infer<typeof BraggadociousPointSchema>;

export const InterExtraction9Schema = z.object({
    "paragraphe": z.array(Paragraphe47Schema),
    "@_nom_orateur": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction9 = z.infer<typeof InterExtraction9Schema>;

export const InterExtraction10Schema = z.object({
    "paragraphe": z.array(Paragraphe49Schema),
    "@_nom_orateur": z.string(),
    "@_qualite": z.string().optional(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction10 = z.infer<typeof InterExtraction10Schema>;

export const InterExtraction11Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe50Schema), Paragraphe51Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type InterExtraction11 = z.infer<typeof InterExtraction11Schema>;

export const Paragraphe53Schema = z.object({
    "orateurs": z.union([FluffyOrateursSchema, z.string()]),
    "texte": Texte50Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema.optional(),
    "@_roledebat": RoledebatSchema.optional(),
});
export type Paragraphe53 = z.infer<typeof Paragraphe53Schema>;

export const InterExtraction12Schema = z.object({
    "paragraphe": z.array(Paragraphe54Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type InterExtraction12 = z.infer<typeof InterExtraction12Schema>;

export const InterExtraction13Schema = z.object({
    "paragraphe": z.array(Paragraphe57Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction13 = z.infer<typeof InterExtraction13Schema>;

export const Point6Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe59Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Point6 = z.infer<typeof Point6Schema>;

export const InterExtraction14Schema = z.object({
    "paragraphe": z.array(Paragraphe62Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction14 = z.infer<typeof InterExtraction14Schema>;

export const InterExtraction16Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe64Schema), Paragraphe65Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": z.string().optional(),
});
export type InterExtraction16 = z.infer<typeof InterExtraction16Schema>;

export const InterExtraction18Schema = z.object({
    "paragraphe": z.array(Paragraphe69Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type InterExtraction18 = z.infer<typeof InterExtraction18Schema>;

export const InterExtraction19Schema = z.object({
    "paragraphe": z.array(Paragraphe72Schema),
    "@_nom_orateur": z.string(),
    "@_qualite": FluffyQualiteSchema,
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction19 = z.infer<typeof InterExtraction19Schema>;

export const InterExtraction20Schema = z.object({
    "paragraphe": z.array(Paragraphe75Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type InterExtraction20 = z.infer<typeof InterExtraction20Schema>;

export const InterExtraction21Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe78Schema), Paragraphe79Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction21 = z.infer<typeof InterExtraction21Schema>;

export const InterExtraction22Schema = z.object({
    "paragraphe": z.array(Paragraphe80Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction22 = z.infer<typeof InterExtraction22Schema>;

export const CunningChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": z.union([ItaliqueClassSchema, TexteTexteSchema]),
    "paragraphe": Paragraphe82Schema.optional(),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type CunningChangementPresidence = z.infer<typeof CunningChangementPresidenceSchema>;

export const InterExtraction23Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe83Schema), Paragraphe84Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": z.string().optional(),
});
export type InterExtraction23 = z.infer<typeof InterExtraction23Schema>;

export const MagentaChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": ItaliqueClassSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "paragraphe": Paragraphe85Schema.optional(),
    "@_nivpoint": z.string().optional(),
});
export type MagentaChangementPresidence = z.infer<typeof MagentaChangementPresidenceSchema>;

export const Paragraphe86Schema = z.object({
    "orateurs": z.union([Orateurs14Schema, z.string()]),
    "texte": Texte78Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_decision": z.string().optional(),
});
export type Paragraphe86 = z.infer<typeof Paragraphe86Schema>;

export const InterExtraction25Schema = z.object({
    "paragraphe": z.array(Paragraphe90Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction25 = z.infer<typeof InterExtraction25Schema>;

export const InterExtraction26Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe91Schema), Paragraphe92Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type InterExtraction26 = z.infer<typeof InterExtraction26Schema>;

export const Paragraphe93Schema = z.object({
    "orateurs": z.union([Orateurs16Schema, z.string()]),
    "texte": Texte84Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_decision": DecisionSchema.optional(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Paragraphe93 = z.infer<typeof Paragraphe93Schema>;

export const InterExtraction27Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe95Schema), Paragraphe96Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction27 = z.infer<typeof InterExtraction27Schema>;

export const InterExtraction28Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe97Schema), Paragraphe98Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction28 = z.infer<typeof InterExtraction28Schema>;

export const InterExtraction29Schema = z.object({
    "paragraphe": z.array(Paragraphe101Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction29 = z.infer<typeof InterExtraction29Schema>;

export const InterExtraction31Schema = z.object({
    "paragraphe": z.array(Paragraphe105Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction31 = z.infer<typeof InterExtraction31Schema>;

export const InterExtraction32Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe108Schema), Paragraphe109Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": IndigoQualiteSchema.optional(),
});
export type InterExtraction32 = z.infer<typeof InterExtraction32Schema>;

export const Point25Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe112Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Point25 = z.infer<typeof Point25Schema>;

export const FriskyChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": ItaliqueClassSchema,
    "paragraphe": Paragraphe113Schema,
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
});
export type FriskyChangementPresidence = z.infer<typeof FriskyChangementPresidenceSchema>;

export const InterExtraction33Schema = z.object({
    "paragraphe": z.array(Paragraphe114Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": z.string().optional(),
});
export type InterExtraction33 = z.infer<typeof InterExtraction33Schema>;

export const InterExtraction34Schema = z.object({
    "paragraphe": z.array(Paragraphe115Schema),
    "@_nom_orateur": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction34 = z.infer<typeof InterExtraction34Schema>;

export const InterExtraction35Schema = z.object({
    "paragraphe": z.array(Paragraphe118Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type InterExtraction35 = z.infer<typeof InterExtraction35Schema>;

export const InterExtraction36Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe119Schema), Paragraphe120Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type InterExtraction36 = z.infer<typeof InterExtraction36Schema>;

export const InterExtraction37Schema = z.object({
    "paragraphe": z.array(Paragraphe123Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction37 = z.infer<typeof InterExtraction37Schema>;

export const InterExtraction38Schema = z.object({
    "paragraphe": z.array(Paragraphe125Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type InterExtraction38 = z.infer<typeof InterExtraction38Schema>;

export const InterExtraction39Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe126Schema), Paragraphe127Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": FluffyQualiteSchema.optional(),
});
export type InterExtraction39 = z.infer<typeof InterExtraction39Schema>;

export const Paragraphe128Schema = z.object({
    "orateurs": z.union([StickyOrateursSchema, z.string()]),
    "texte": Texte106Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": DecisionSchema.optional(),
});
export type Paragraphe128 = z.infer<typeof Paragraphe128Schema>;

export const InterExtraction40Schema = z.object({
    "paragraphe": z.array(Paragraphe130Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction40 = z.infer<typeof InterExtraction40Schema>;

export const MischievousChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": ItaliqueClassSchema,
    "paragraphe": Paragraphe132Schema,
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type MischievousChangementPresidence = z.infer<typeof MischievousChangementPresidenceSchema>;

export const InterExtraction41Schema = z.object({
    "paragraphe": z.array(Paragraphe133Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction41 = z.infer<typeof InterExtraction41Schema>;

export const InterExtraction42Schema = z.object({
    "paragraphe": z.array(Paragraphe134Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction42 = z.infer<typeof InterExtraction42Schema>;

export const Paragraphe138Schema = z.object({
    "orateurs": z.union([IndecentOrateursSchema, z.string()]),
    "texte": Texte113Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_roledebat": RoledebatSchema.optional(),
    "@_decision": z.string().optional(),
});
export type Paragraphe138 = z.infer<typeof Paragraphe138Schema>;

export const InterExtraction43Schema = z.object({
    "paragraphe": z.array(Paragraphe139Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction43 = z.infer<typeof InterExtraction43Schema>;

export const Point35Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe141Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Point35 = z.infer<typeof Point35Schema>;

export const InterExtraction44Schema = z.object({
    "paragraphe": z.array(Paragraphe142Schema),
    "@_nom_orateur": z.string(),
    "@_qualite": FluffyQualiteSchema,
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction44 = z.infer<typeof InterExtraction44Schema>;

export const InterExtraction45Schema = z.object({
    "paragraphe": z.array(Paragraphe144Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction45 = z.infer<typeof InterExtraction45Schema>;

export const Paragraphe145Schema = z.object({
    "orateurs": z.union([Orateurs25Schema, z.string()]),
    "texte": Texte121Schema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": z.string().optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": FluffyCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Paragraphe145 = z.infer<typeof Paragraphe145Schema>;

export const InterExtraction46Schema = z.object({
    "paragraphe": z.array(Paragraphe146Schema),
    "@_nom_orateur": z.string(),
    "@_qualite": z.string().optional(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type InterExtraction46 = z.infer<typeof InterExtraction46Schema>;

export const Point37Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe149Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Point37 = z.infer<typeof Point37Schema>;

export const PurpleSommaire3Schema = z.object({
    "titreStruct": PurpleTitreStructSchema,
    "para": z.union([z.array(z.union([IndigoParaSchema, z.string()])), IndecentParaSchema]).optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "presidentSeance": z.union([z.array(PresidentSeanceElementSchema), PresidentSeanceElementSchema]).optional(),
});
export type PurpleSommaire3 = z.infer<typeof PurpleSommaire3Schema>;

export const FluffyTitreStructSchema = z.object({
    "intitule": z.union([FluffyIntituleSchema, IntituleEnumSchema]),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type FluffyTitreStruct = z.infer<typeof FluffyTitreStructSchema>;

export const StickyTitreStructSchema = z.object({
    "intitule": z.union([StickyIntituleSchema, z.string()]),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type StickyTitreStruct = z.infer<typeof StickyTitreStructSchema>;

export const IndigoTitreStructSchema = z.object({
    "intitule": IndigoIntituleSchema,
    "@_type_debat": TypeDebatSchema.optional(),
    "@_id_syceron": z.string(),
});
export type IndigoTitreStruct = z.infer<typeof IndigoTitreStructSchema>;

export const IndecentTitreStructSchema = z.object({
    "intitule": z.union([IndecentIntituleSchema, z.string()]),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type IndecentTitreStruct = z.infer<typeof IndecentTitreStructSchema>;

export const PurpleSommaire1Schema = z.object({
    "titreStruct": CunningTitreStructSchema,
    "para": Sommaire1ParaClassSchema,
    "sommaire2": Sommaire1Sommaire2ClassSchema,
    "@_valeur_pts_odj": z.string(),
});
export type PurpleSommaire1 = z.infer<typeof PurpleSommaire1Schema>;

export const IndigoSommaire3Schema = z.object({
    "titreStruct": MagentaTitreStructSchema,
    "para": z.union([z.array(Para1Schema), Para2Schema]).optional(),
});
export type IndigoSommaire3 = z.infer<typeof IndigoSommaire3Schema>;

export const IndecentSommaire3Schema = z.object({
    "titreStruct": FriskyTitreStructSchema,
    "para": LienAdtElementSchema.optional(),
});
export type IndecentSommaire3 = z.infer<typeof IndecentSommaire3Schema>;

export const HilariousSommaire3Schema = z.object({
    "titreStruct": BraggadociousTitreStructSchema,
    "para": z.union([z.array(z.union([Para3Schema, z.string()])), Para4Schema]).optional(),
});
export type HilariousSommaire3 = z.infer<typeof HilariousSommaire3Schema>;

export const TitreStruct3Schema = z.object({
    "intitule": z.union([BraggadociousIntituleSchema, z.string()]),
    "@_id_syceron": z.string(),
});
export type TitreStruct3 = z.infer<typeof TitreStruct3Schema>;

export const FinSeancePointSchema = z.object({
    "orateurs": z.string(),
    "texte": TexteEnumSchema,
    "paragraphe": z.array(PurpleParagrapheSchema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": PurpleCodeGrammaireSchema,
    "@_code_style": PurpleCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type FinSeancePoint = z.infer<typeof FinSeancePointSchema>;

export const OuvertureSeanceSchema = z.object({
    "orateurs": z.union([FluffyOrateursSchema, z.string()]),
    "texte": z.union([IndecentTexteSchema, TexteTexteSchema]),
    "paragraphe": z.union([z.array(FluffyParagrapheSchema), TentacledParagrapheSchema]),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": OuvertureSeanceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "point": OuvertureSeancePointSchema.optional(),
});
export type OuvertureSeance = z.infer<typeof OuvertureSeanceSchema>;

export const PurpleInterExtractionSchema = z.object({
    "paragraphe": z.array(IndigoParagrapheSchema),
    "@_nom_orateur": z.string(),
    "@_qualite": FluffyQualiteSchema,
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type PurpleInterExtraction = z.infer<typeof PurpleInterExtractionSchema>;

export const TentacledInterExtractionSchema = z.object({
    "paragraphe": z.union([z.array(MischievousParagrapheSchema), BraggadociousParagrapheSchema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": z.string().optional(),
});
export type TentacledInterExtraction = z.infer<typeof TentacledInterExtractionSchema>;

export const IndigoInterExtractionSchema = z.object({
    "paragraphe": z.array(Paragraphe5Schema),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type IndigoInterExtraction = z.infer<typeof IndigoInterExtractionSchema>;

export const IndecentPointSchema = z.object({
    "interExtraction": z.union([z.array(IndecentInterExtractionSchema), HilariousInterExtractionSchema]),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": PurpleBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "paragraphe": z.array(Paragraphe10Schema).optional(),
});
export type IndecentPoint = z.infer<typeof IndecentPointSchema>;

export const CunningInterExtractionSchema = z.object({
    "paragraphe": z.union([z.array(Paragraphe13Schema), Paragraphe14Schema]),
    "@_nom_orateur": z.string(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "@_qualite": z.string().optional(),
    "changementPresidence": IndigoChangementPresidenceSchema.optional(),
});
export type CunningInterExtraction = z.infer<typeof CunningInterExtractionSchema>;

export const AmbitiousPointSchema = z.object({
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "paragraphe": z.array(Paragraphe24Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "interExtraction": MischievousInterExtractionSchema.optional(),
    "@_structure": StructureSchema.optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_bibard": FluffyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type AmbitiousPoint = z.infer<typeof AmbitiousPointSchema>;

export const BraggadociousInterExtractionSchema = z.object({
    "paragraphe": z.array(Paragraphe25Schema),
    "@_nom_orateur": z.string(),
    "@_qualite": PurpleQualiteSchema,
    "@_id_acteur": IdActeurSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
});
export type BraggadociousInterExtraction = z.infer<typeof BraggadociousInterExtractionSchema>;

export const MischievousPointSchema = z.object({
    "interExtraction": z.union([z.array(InterExtraction5Schema), InterExtraction6Schema]),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string(),
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "point": BraggadociousPointSchema.optional(),
    "paragraphe": z.array(Paragraphe43Schema).optional(),
});
export type MischievousPoint = z.infer<typeof MischievousPointSchema>;

export const Point3Schema = z.object({
    "interExtraction": InterExtraction12Schema.optional(),
    "paragraphe": z.array(Paragraphe55Schema).optional(),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema.optional(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "@_code_style": TentacledCodeStyleSchema.optional(),
});
export type Point3 = z.infer<typeof Point3Schema>;

export const Point5Schema = z.object({
    "interExtraction": InterExtraction13Schema,
    "paragraphe": z.array(Paragraphe58Schema),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string(),
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "point": Point6Schema.optional(),
});
export type Point5 = z.infer<typeof Point5Schema>;

export const Point9Schema = z.object({
    "interExtraction": InterExtraction14Schema,
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": TentacledBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
});
export type Point9 = z.infer<typeof Point9Schema>;

export const Point15Schema = z.object({
    "interExtraction": InterExtraction21Schema,
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": IndecentBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
});
export type Point15 = z.infer<typeof Point15Schema>;

export const Point16Schema = z.object({
    "interExtraction": InterExtraction22Schema.optional(),
    "paragraphe": z.array(Paragraphe81Schema),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema.optional(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "@_code_style": TentacledCodeStyleSchema.optional(),
});
export type Point16 = z.infer<typeof Point16Schema>;

export const InterExtraction24Schema = z.object({
    "paragraphe": z.union([z.array(Paragraphe86Schema), Paragraphe87Schema]),
    "@_nom_orateur": z.string(),
    "@_qualite": z.string().optional(),
    "@_id_acteur": z.string(),
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_id_mandat": z.string(),
    "changementPresidence": MagentaChangementPresidenceSchema.optional(),
});
export type InterExtraction24 = z.infer<typeof InterExtraction24Schema>;

export const Point20Schema = z.object({
    "interExtraction": InterExtraction29Schema,
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": StickyBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "paragraphe": z.array(Paragraphe102Schema).optional(),
});
export type Point20 = z.infer<typeof Point20Schema>;

export const Point22Schema = z.object({
    "interExtraction": z.union([z.array(InterExtraction30Schema), InterExtraction31Schema]),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": StickyBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "paragraphe": Paragraphe106Schema.optional(),
});
export type Point22 = z.infer<typeof Point22Schema>;

export const Point24Schema = z.object({
    "interExtraction": InterExtraction32Schema,
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": HilariousBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "paragraphe": z.union([z.array(Paragraphe110Schema), Paragraphe111Schema]).optional(),
});
export type Point24 = z.infer<typeof Point24Schema>;

export const Point30Schema = z.object({
    "interExtraction": InterExtraction40Schema,
    "paragraphe": z.array(Paragraphe131Schema),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string(),
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
});
export type Point30 = z.infer<typeof Point30Schema>;

export const Point34Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe140Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "interExtraction": InterExtraction43Schema.optional(),
    "point": Point35Schema.optional(),
});
export type Point34 = z.infer<typeof Point34Schema>;

export const ChangementPresidence1Schema = z.object({
    "orateurs": z.string(),
    "texte": ItaliqueClassSchema,
    "paragraphe": z.array(Paragraphe143Schema),
    "interExtraction": InterExtraction44Schema,
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type ChangementPresidence1 = z.infer<typeof ChangementPresidence1Schema>;

export const FluffySommaire3Schema = z.object({
    "titreStruct": FluffyTitreStructSchema,
    "para": z.union([z.array(HilariousParaSchema), AmbitiousParaSchema]).optional(),
    "presidentSeance": PresidentSeanceElementSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type FluffySommaire3 = z.infer<typeof FluffySommaire3Schema>;

export const TentacledSommaire3Schema = z.object({
    "titreStruct": StickyTitreStructSchema,
    "para": z.union([z.array(z.union([MagentaParaSchema, z.string()])), FriskyParaSchema]).optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "presidentSeance": z.union([z.array(PresidentSeanceElementSchema), PresidentSeanceElementSchema]).optional(),
});
export type TentacledSommaire3 = z.infer<typeof TentacledSommaire3Schema>;

export const StickySommaire3Schema = z.object({
    "titreStruct": IndigoTitreStructSchema,
    "para": z.union([z.array(MischievousParaSchema), BraggadociousParaSchema]).optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "presidentSeance": PresidentSeanceElementSchema.optional(),
});
export type StickySommaire3 = z.infer<typeof StickySommaire3Schema>;

export const TentacledSommaire2Schema = z.object({
    "titreStruct": MischievousTitreStructSchema,
    "para": z.array(Para1Schema).optional(),
    "sommaire3": z.union([z.array(IndigoSommaire3Schema), IndecentSommaire3Schema]).optional(),
});
export type TentacledSommaire2 = z.infer<typeof TentacledSommaire2Schema>;

export const StickySommaire2Schema = z.object({
    "titreStruct": TitreStruct2Schema,
    "sommaire3": z.union([z.array(HilariousSommaire3Schema), AmbitiousSommaire3Schema]),
    "para": z.array(LienAdtElementSchema).optional(),
    "presidentSeance": PresidentSeanceElementSchema.optional(),
});
export type StickySommaire2 = z.infer<typeof StickySommaire2Schema>;

export const CunningSommaire3Schema = z.object({
    "titreStruct": TitreStruct3Schema,
    "para": z.union([z.array(z.union([Para5Schema, z.string()])), Para6Schema]).optional(),
    "presidentSeance": PresidentSeanceElementSchema.optional(),
});
export type CunningSommaire3 = z.infer<typeof CunningSommaire3Schema>;

export const FinSeanceSchema = z.object({
    "point": FinSeancePointSchema,
});
export type FinSeance = z.infer<typeof FinSeanceSchema>;

export const FluffyChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": TexteTexteSchema,
    "paragraphe": z.array(IndecentParagrapheSchema),
    "interExtraction": PurpleInterExtractionSchema,
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type FluffyChangementPresidence = z.infer<typeof FluffyChangementPresidenceSchema>;

export const IndigoPointSchema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe7Schema),
    "point": z.array(IndecentPointSchema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type IndigoPoint = z.infer<typeof IndigoPointSchema>;

export const CunningPointSchema = z.object({
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "paragraphe": z.array(Paragraphe26Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "interExtraction": BraggadociousInterExtractionSchema.optional(),
    "@_structure": StructureSchema.optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type CunningPoint = z.infer<typeof CunningPointSchema>;

export const Point2Schema = z.object({
    "interExtraction": z.union([z.array(InterExtraction10Schema), InterExtraction11Schema]),
    "paragraphe": z.union([z.array(Paragraphe52Schema), Paragraphe53Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": TentacledBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "point": Point3Schema.optional(),
});
export type Point2 = z.infer<typeof Point2Schema>;

export const Point8Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe61Schema),
    "point": z.array(Point9Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Point8 = z.infer<typeof Point8Schema>;

export const Point14Schema = z.object({
    "interExtraction": InterExtraction20Schema,
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": IndecentBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "paragraphe": z.union([z.array(Paragraphe76Schema), Paragraphe77Schema]).optional(),
    "point": z.array(Point15Schema).optional(),
});
export type Point14 = z.infer<typeof Point14Schema>;

export const Point21Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe103Schema),
    "point": z.array(Point22Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Point21 = z.infer<typeof Point21Schema>;

export const Point23Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe107Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "point": z.union([z.array(Point24Schema), Point25Schema]).optional(),
});
export type Point23 = z.infer<typeof Point23Schema>;

export const Point29Schema = z.object({
    "interExtraction": z.union([z.array(InterExtraction38Schema), InterExtraction39Schema]),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": AmbitiousBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "paragraphe": z.union([z.array(Paragraphe128Schema), Paragraphe129Schema]).optional(),
    "point": Point30Schema.optional(),
});
export type Point29 = z.infer<typeof Point29Schema>;

export const Point33Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe138Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "point": Point34Schema.optional(),
});
export type Point33 = z.infer<typeof Point33Schema>;

export const BraggadociousChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": ItaliqueClassSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "interExtraction": InterExtraction45Schema.optional(),
    "paragraphe": z.array(Paragraphe145Schema).optional(),
    "changementPresidence": ChangementPresidence1Schema.optional(),
    "@_nivpoint": z.string().optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
});
export type BraggadociousChangementPresidence = z.infer<typeof BraggadociousChangementPresidenceSchema>;

export const PurpleSommaire2Schema = z.object({
    "titreStruct": TentacledTitreStructSchema,
    "para": z.union([z.array(z.union([TentacledParaSchema, z.string()])), StickyParaSchema]).optional(),
    "sommaire3": z.union([z.array(PurpleSommaire3Schema), FluffySommaire3Schema]).optional(),
    "presidentSeance": z.union([z.array(PresidentSeanceElementSchema), PresidentSeanceElementSchema]).optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type PurpleSommaire2 = z.infer<typeof PurpleSommaire2Schema>;

export const FluffySommaire2Schema = z.object({
    "titreStruct": IndecentTitreStructSchema,
    "sommaire3": z.union([z.array(TentacledSommaire3Schema), StickySommaire3Schema]).optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "para": z.union([z.array(LienAdtElementSchema), CunningParaSchema]).optional(),
});
export type FluffySommaire2 = z.infer<typeof FluffySommaire2Schema>;

export const PurpleChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": z.union([ItaliqueClassSchema, TexteTexteSchema]),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "paragraphe": z.union([z.array(AmbitiousParagrapheSchema), CunningParagrapheSchema]).optional(),
    "@_nivpoint": z.string().optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "changementPresidence": FluffyChangementPresidenceSchema.optional(),
    "interExtraction": FluffyInterExtractionSchema.optional(),
    "point": FluffyPointSchema.optional(),
});
export type PurpleChangementPresidence = z.infer<typeof PurpleChangementPresidenceSchema>;

export const StickyChangementPresidenceSchema = z.object({
    "orateurs": z.string(),
    "texte": ItaliqueClassSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": ChangementPresidenceCodeGrammaireSchema,
    "@_code_style": OuvertureSeanceCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "paragraphe": z.array(Paragraphe6Schema).optional(),
    "@_nivpoint": z.string().optional(),
    "interExtraction": IndigoInterExtractionSchema.optional(),
    "point": IndigoPointSchema.optional(),
});
export type StickyChangementPresidence = z.infer<typeof StickyChangementPresidenceSchema>;

export const HilariousPointSchema = z.object({
    "interExtraction": z.union([z.array(MagentaInterExtractionSchema), FriskyInterExtractionSchema]).optional(),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema.optional(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "paragraphe": z.union([z.array(Paragraphe21Schema), Paragraphe22Schema]).optional(),
    "point": z.union([z.array(AmbitiousPointSchema), CunningPointSchema]).optional(),
    "changementPresidence": IndecentChangementPresidenceSchema.optional(),
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "@_code_style": TentacledCodeStyleSchema.optional(),
});
export type HilariousPoint = z.infer<typeof HilariousPointSchema>;

export const Point7Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe60Schema),
    "point": Point8Schema,
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Point7 = z.infer<typeof Point7Schema>;

export const Point13Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe74Schema),
    "point": z.array(Point14Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Point13 = z.infer<typeof Point13Schema>;

export const Point19Schema = z.object({
    "interExtraction": z.union([z.array(InterExtraction27Schema), InterExtraction28Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema.optional(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": StickyBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "paragraphe": z.union([z.array(Paragraphe99Schema), Paragraphe100Schema]).optional(),
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "point": z.union([z.array(Point20Schema), Point21Schema]).optional(),
    "@_code_style": TentacledCodeStyleSchema.optional(),
});
export type Point19 = z.infer<typeof Point19Schema>;

export const Point28Schema = z.object({
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "paragraphe": z.array(Paragraphe124Schema),
    "point": z.array(Point29Schema).optional(),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "interExtraction": InterExtraction37Schema.optional(),
    "@_structure": StructureSchema.optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_bibard": AmbitiousBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Point28 = z.infer<typeof Point28Schema>;

export const Point32Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe137Schema),
    "point": Point33Schema.optional(),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
});
export type Point32 = z.infer<typeof Point32Schema>;

export const Point36Schema = z.object({
    "orateurs": z.string(),
    "texte": z.string(),
    "paragraphe": z.array(Paragraphe148Schema),
    "changementPresidence": BraggadociousChangementPresidenceSchema.optional(),
    "interExtraction": z.union([z.array(InterExtraction46Schema), InterExtraction47Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": PurpleCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "point": Point37Schema.optional(),
});
export type Point36 = z.infer<typeof Point36Schema>;

export const Sommaire1ElementSchema = z.object({
    "titreStruct": HilariousTitreStructSchema,
    "@_valeur_pts_odj": z.string(),
    "para": z.union([z.array(PurpleParaSchema), FluffyParaSchema]).optional(),
    "sommaire2": z.union([z.array(PurpleSommaire2Schema), FluffySommaire2Schema]).optional(),
    "presidentSeance": z.union([z.array(PresidentSeanceElementSchema), PresidentSeanceElementSchema]).optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Sommaire1Element = z.infer<typeof Sommaire1ElementSchema>;

export const Point4Schema = z.object({
    "orateurs": z.string(),
    "texte": IndigoTexteSchema,
    "paragraphe": z.array(Paragraphe56Schema),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "point": z.union([z.array(Point5Schema), Point7Schema]).optional(),
});
export type Point4 = z.infer<typeof Point4Schema>;

export const Point12Schema = z.object({
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "paragraphe": z.array(Paragraphe73Schema),
    "point": Point13Schema.optional(),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "interExtraction": InterExtraction19Schema.optional(),
    "@_structure": StructureSchema.optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_bibard": TentacledBibardSchema.optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
});
export type Point12 = z.infer<typeof Point12Schema>;

export const Point18Schema = z.object({
    "interExtraction": z.union([z.array(InterExtraction25Schema), InterExtraction26Schema]),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": z.string(),
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string(),
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "paragraphe": z.union([z.array(Paragraphe93Schema), Paragraphe94Schema]).optional(),
    "point": z.union([z.array(Point19Schema), Point23Schema]).optional(),
});
export type Point18 = z.infer<typeof Point18Schema>;

export const Point27Schema = z.object({
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "paragraphe": z.union([z.array(Paragraphe121Schema), Paragraphe122Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "interExtraction": z.union([z.array(InterExtraction35Schema), InterExtraction36Schema]).optional(),
    "@_structure": StructureSchema.optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "point": Point28Schema.optional(),
});
export type Point27 = z.infer<typeof Point27Schema>;

export const Point31Schema = z.object({
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "paragraphe": z.union([z.array(Paragraphe135Schema), Paragraphe136Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "point": Point32Schema.optional(),
    "interExtraction": z.union([z.array(InterExtraction41Schema), InterExtraction42Schema]).optional(),
    "@_structure": StructureSchema.optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "changementPresidence": MischievousChangementPresidenceSchema.optional(),
});
export type Point31 = z.infer<typeof Point31Schema>;

export const SommaireSchema = z.object({
    "presidentSeance": PresidentSeanceElementSchema,
    "sommaire1": z.union([z.array(Sommaire1ElementSchema), PurpleSommaire1Schema]),
    "sommaire3": z.union([z.array(CunningSommaire3Schema), MagentaSommaire3Schema]).optional(),
    "sommaire2": z.union([z.array(TentacledSommaire2Schema), StickySommaire2Schema]).optional(),
});
export type Sommaire = z.infer<typeof SommaireSchema>;

export const Point1Schema = z.object({
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "paragraphe": z.array(Paragraphe48Schema).optional(),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_type_debat": TypeDebatSchema.optional(),
    "@_valeur": z.string(),
    "interExtraction": z.union([z.array(InterExtraction8Schema), InterExtraction9Schema]).optional(),
    "@_structure": StructureSchema.optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "point": z.union([z.array(Point2Schema), Point4Schema]).optional(),
});
export type Point1 = z.infer<typeof Point1Schema>;

export const Point11Schema = z.object({
    "interExtraction": z.union([z.array(InterExtraction17Schema), InterExtraction18Schema]),
    "paragraphe": z.union([z.array(Paragraphe70Schema), Paragraphe71Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": IndigoBibardSchema,
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "point": Point12Schema.optional(),
});
export type Point11 = z.infer<typeof Point11Schema>;

export const Point26Schema = z.object({
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "paragraphe": z.union([z.array(Paragraphe116Schema), Paragraphe117Schema]).optional(),
    "point": z.union([z.array(Point27Schema), Point31Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "interExtraction": z.union([z.array(InterExtraction33Schema), InterExtraction34Schema]).optional(),
    "@_structure": StructureSchema.optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "changementPresidence": FriskyChangementPresidenceSchema.optional(),
});
export type Point26 = z.infer<typeof Point26Schema>;

export const MetadonneesSchema = z.object({
    "dateSeance": z.number(),
    "dateSeanceJour": z.string(),
    "numSeanceJour": z.union([NumSeanceJourEnumSchema, z.number()]),
    "numSeance": z.number(),
    "typeAssemblee": TypeAssembleeSchema,
    "legislature": z.number(),
    "session": SessionSchema,
    "nomFichierJo": z.number(),
    "validite": ValiditeSchema,
    "etat": EtatSchema,
    "diffusion": DiffusionSchema,
    "version": VersionSchema,
    "environnement": EnvironnementSchema,
    "heureGeneration": z.coerce.date(),
    "sommaire": SommaireSchema,
});
export type Metadonnees = z.infer<typeof MetadonneesSchema>;

export const FriskyPointSchema = z.object({
    "interExtraction": z.union([z.array(InterExtraction3Schema), InterExtraction4Schema]),
    "paragraphe": z.union([z.array(Paragraphe39Schema), Paragraphe40Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema,
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema,
    "@_id_mandat": IdMandatSchema,
    "@_id_nomination_oe": z.string(),
    "@_id_nomination_op": IdNominationOpSchema,
    "@_orateur": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string(),
    "@_art": z.string(),
    "@_adt": z.string(),
    "@_ssadt": z.string(),
    "point": z.union([z.array(MischievousPointSchema), Point1Schema]).optional(),
    "changementPresidence": IndecentChangementPresidenceSchema.optional(),
});
export type FriskyPoint = z.infer<typeof FriskyPointSchema>;

export const Point10Schema = z.object({
    "interExtraction": z.union([z.array(InterExtraction15Schema), InterExtraction16Schema]).optional(),
    "paragraphe": z.union([z.array(Paragraphe66Schema), Paragraphe67Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema.optional(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "point": z.union([z.array(Point11Schema), Point16Schema]).optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Point10 = z.infer<typeof Point10Schema>;

export const Point17Schema = z.object({
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "paragraphe": z.union([z.array(Paragraphe88Schema), Paragraphe89Schema]).optional(),
    "point": z.union([z.array(Point18Schema), Point26Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "interExtraction": z.union([z.array(InterExtraction23Schema), InterExtraction24Schema]).optional(),
    "@_structure": StructureSchema.optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "changementPresidence": CunningChangementPresidenceSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type Point17 = z.infer<typeof Point17Schema>;

export const MagentaPointSchema = z.object({
    "interExtraction": z.union([z.array(InterExtraction1Schema), InterExtraction2Schema]).optional(),
    "paragraphe": z.union([z.array(Paragraphe33Schema), Paragraphe34Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema.optional(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "orateurs": z.string().optional(),
    "texte": Texte75Schema.optional(),
    "point": z.union([z.array(FriskyPointSchema), Point10Schema]).optional(),
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "changementPresidence": HilariousChangementPresidenceSchema.optional(),
});
export type MagentaPoint = z.infer<typeof MagentaPointSchema>;

export const StickyPointSchema = z.object({
    "interExtraction": z.union([z.array(AmbitiousInterExtractionSchema), CunningInterExtractionSchema]).optional(),
    "@_nivpoint": z.string(),
    "@_structure": StructureSchema.optional(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": z.string().optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": z.string().optional(),
    "@_orateur": z.string().optional(),
    "@_code_grammaire": FluffyCodeGrammaireSchema,
    "@_code_parole": CodeParoleSchema,
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "paragraphe": z.union([z.array(Paragraphe15Schema), Paragraphe16Schema]).optional(),
    "point": z.union([z.array(HilariousPointSchema), MagentaPointSchema]).optional(),
    "orateurs": z.string().optional(),
    "texte": IndigoTexteSchema.optional(),
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_type_debat": TypeDebatSchema.optional(),
    "changementPresidence": StickyChangementPresidenceSchema.optional(),
});
export type StickyPoint = z.infer<typeof StickyPointSchema>;

export const PurplePointSchema = z.object({
    "orateurs": z.union([FluffyOrateursSchema, z.string()]).optional(),
    "texte": z.union([Texte117Schema, z.string()]).optional(),
    "paragraphe": z.union([z.array(Paragraphe3Schema), Paragraphe4Schema]).optional(),
    "@_nivpoint": z.string(),
    "@_valeur_ptsodj": z.string(),
    "@_ordinal_prise": z.string(),
    "@_id_preparation": z.string(),
    "@_ordre_absolu_seance": z.string(),
    "@_code_grammaire": StickyCodeGrammaireSchema,
    "@_code_style": TentacledCodeStyleSchema.optional(),
    "@_code_parole": z.string(),
    "@_sommaire": z.string(),
    "@_id_syceron": z.string(),
    "@_valeur": z.string(),
    "point": z.union([z.array(StickyPointSchema), Point17Schema]).optional(),
    "interExtraction": z.union([z.array(TentacledInterExtractionSchema), StickyInterExtractionSchema]).optional(),
    "@_bibard": z.string().optional(),
    "@_art": z.string().optional(),
    "@_adt": z.string().optional(),
    "@_ssadt": z.string().optional(),
    "@_structure": StructureSchema.optional(),
    "@_id_acteur": IdActeurSchema.optional(),
    "@_id_mandat": IdMandatSchema.optional(),
    "@_id_nomination_oe": z.string().optional(),
    "@_id_nomination_op": IdNominationOpSchema.optional(),
    "@_orateur": z.string().optional(),
    "changementPresidence": z.union([z.array(ChangementPresidenceElementSchema), PurpleChangementPresidenceSchema]).optional(),
    "@_type_debat": TypeDebatSchema.optional(),
});
export type PurplePoint = z.infer<typeof PurplePointSchema>;

export const ContenuSchema = z.object({
    "quantiemes": QuantiemesSchema,
    "ouvertureSeance": OuvertureSeanceSchema,
    "point": z.union([z.array(PurplePointSchema), Point36Schema]),
    "finSeance": FinSeanceSchema.optional(),
});
export type Contenu = z.infer<typeof ContenuSchema>;

export const CompteRenduClassSchema = z.object({
    "uid": z.string(),
    "seanceRef": z.string(),
    "sessionRef": SessionRefSchema,
    "metadonnees": MetadonneesSchema,
    "contenu": ContenuSchema,
    "@_xmlns": z.string(),
});
export type CompteRenduClass = z.infer<typeof CompteRenduClassSchema>;

export const CompteRenduSchema = z.object({
    "?xml": XmlSchema,
    "compteRendu": CompteRenduClassSchema,
});
export type CompteRendu = z.infer<typeof CompteRenduSchema>;
