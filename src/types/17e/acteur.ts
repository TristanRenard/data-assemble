import * as z from "zod";


export const IntituleSchema = z.string();
export type Intitule = z.infer<typeof IntituleSchema>;


export const TypeLibelleSchema = z.enum([
    "Adresse officielle",
    "Adresse publiée de circonscription",
    "Adresse publiée pour Paris ou sa région",
    "Contact presse",
    "Facebook",
    "Instagram",
    "Linkedin",
    "Mèl",
    "Site internet",
    "Twitter",
    "Télécopie",
    "Téléphone",
    "Url sénateur",
]);
export type TypeLibelle = z.infer<typeof TypeLibelleSchema>;


export const AdresseXsiTypeSchema = z.enum([
    "AdresseMail_Type",
    "AdressePostale_Type",
    "AdresseSiteWeb_Type",
    "AdresseTelephonique_Type",
]);
export type AdresseXsiType = z.infer<typeof AdresseXsiTypeSchema>;


export const CivSchema = z.enum([
    "",
    "M.",
    "Mme",
]);
export type Civ = z.infer<typeof CivSchema>;


export const PaysNaisSchema = z.string();
export type PaysNais = z.infer<typeof PaysNaisSchema>;


export const NumDepartementEnumSchema = z.enum([
    "2A",
    "2B",
]);
export type NumDepartementEnum = z.infer<typeof NumDepartementEnumSchema>;


export const RegionSchema = z.string();
export type Region = z.infer<typeof RegionSchema>;


export const RegionTypeSchema = z.enum([
    "Collectivités d'outre-mer et Nouvelle-Calédonie",
    "Dom",
    "Français établis hors de France",
    "Métropolitain",
]);
export type RegionType = z.infer<typeof RegionTypeSchema>;


export const TypeOrganeSchema = z.string();
export type TypeOrgane = z.infer<typeof TypeOrganeSchema>;


export const MandatXsiTypeSchema = z.enum([
    "MandatAvecSuppleant_Type",
    "MandatMission_Type",
    "MandatParlementaire_type",
    "MandatSimple_Type",
]);
export type MandatXsiType = z.infer<typeof MandatXsiTypeSchema>;


export const FamSocProSchema = z.enum([
    "Agriculteurs exploitants",
    "Artisans, commerçants, chefs d'entreprises",
    "Artisans, commerçants et chefs d'entreprise",
    "Autres personnes sans activité professionnelle",
    "Cadres et professions intellectuelles supérieures",
    "Employés",
    "Professions Intermédiaires",
    "Ouvriers",
    "Professions intermédiaires",
    "Retraités",
    "Sans profession déclarée",
]);
export type FamSocPro = z.infer<typeof FamSocProSchema>;


export const UidXsiTypeSchema = z.enum([
    "IdActeur_type",
]);
export type UidXsiType = z.infer<typeof UidXsiTypeSchema>;


export const EncodingSchema = z.enum([
    "UTF-8",
]);
export type Encoding = z.infer<typeof EncodingSchema>;

export const AdresseSchema = z.object({
    "uid": z.string(),
    "type": z.number(),
    "typeLibelle": TypeLibelleSchema,
    "poids": z.union([z.number(), z.null()]),
    "adresseDeRattachement": z.union([z.null(), z.string()]),
    "intitule": z.union([IntituleSchema, z.null()]).optional(),
    "numeroRue": z.union([z.number(), z.null(), z.string()]).optional(),
    "nomRue": z.union([z.null(), z.string()]).optional(),
    "complementAdresse": z.union([z.null(), z.string()]).optional(),
    "codePostal": z.union([z.number(), z.null()]).optional(),
    "ville": z.union([z.null(), z.string()]).optional(),
    "@_xmlns:xsi": z.string(),
    "@_xsi:type": AdresseXsiTypeSchema,
    "valElec": z.union([z.number(), z.null(), z.string()]).optional(),
});
export type Adresse = z.infer<typeof AdresseSchema>;

export const IdentSchema = z.object({
    "civ": CivSchema,
    "prenom": z.string(),
    "nom": z.string(),
    "alpha": z.string(),
    "trigramme": z.union([z.null(), z.string()]),
});
export type Ident = z.infer<typeof IdentSchema>;

export const InfoNaissanceSchema = z.object({
    "dateNais": z.union([z.null(), z.string()]),
    "villeNais": z.union([z.null(), z.string()]),
    "depNais": z.union([z.null(), z.string()]),
    "paysNais": z.union([PaysNaisSchema, z.null()]),
});
export type InfoNaissance = z.infer<typeof InfoNaissanceSchema>;

export const CollaborateurElementSchema = z.object({
    "qualite": CivSchema,
    "prenom": z.string(),
    "nom": z.string(),
    "dateDebut": z.null(),
    "dateFin": z.null(),
});
export type CollaborateurElement = z.infer<typeof CollaborateurElementSchema>;

export const LieuSchema = z.object({
    "region": z.union([RegionSchema, z.null()]),
    "regionType": z.union([RegionTypeSchema, z.null()]),
    "departement": z.union([z.null(), z.string()]),
    "numDepartement": z.union([NumDepartementEnumSchema, z.number(), z.null()]),
    "numCirco": z.union([z.number(), z.null()]),
});
export type Lieu = z.infer<typeof LieuSchema>;

export const InfosQualiteSchema = z.object({
    "codeQualite": z.union([z.null(), z.string()]),
    "libQualite": z.string(),
    "libQualiteSex": z.union([z.null(), z.string()]),
});
export type InfosQualite = z.infer<typeof InfosQualiteSchema>;

export const MandatureSchema = z.object({
    "datePriseFonction": z.union([z.null(), z.string()]),
    "causeFin": z.union([z.null(), z.string()]),
    "premiereElection": z.number(),
    "placeHemicycle": z.union([z.number(), z.null()]),
    "mandatRemplaceRef": z.union([z.null(), z.string()]),
});
export type Mandature = z.infer<typeof MandatureSchema>;

export const OrganesSchema = z.object({
    "organeRef": z.union([z.array(z.string()), z.string()]),
});
export type Organes = z.infer<typeof OrganesSchema>;

export const SuppleantSchema = z.object({
    "dateDebut": z.string(),
    "dateFin": z.union([z.null(), z.string()]),
    "suppleantRef": z.string(),
});
export type Suppleant = z.infer<typeof SuppleantSchema>;

export const SocProcInseeSchema = z.object({
    "catSocPro": z.union([z.null(), z.string()]),
    "famSocPro": z.union([FamSocProSchema, z.null()]),
});
export type SocProcInsee = z.infer<typeof SocProcInseeSchema>;

export const UidSchema = z.object({
    "#text": z.string(),
    "@_xmlns:xsi": z.string(),
    "@_xsi:type": UidXsiTypeSchema,
});
export type Uid = z.infer<typeof UidSchema>;

export const XmlSchema = z.object({
    "@_version": z.string(),
    "@_encoding": EncodingSchema,
});
export type Xml = z.infer<typeof XmlSchema>;

export const AdressesSchema = z.object({
    "adresse": z.array(AdresseSchema),
});
export type Adresses = z.infer<typeof AdressesSchema>;

export const EtatCivilSchema = z.object({
    "ident": IdentSchema,
    "infoNaissance": InfoNaissanceSchema,
    "dateDeces": z.union([z.null(), z.string()]),
});
export type EtatCivil = z.infer<typeof EtatCivilSchema>;

export const CollaborateursClassSchema = z.object({
    "collaborateur": z.union([z.array(CollaborateurElementSchema), CollaborateurElementSchema]),
});
export type CollaborateursClass = z.infer<typeof CollaborateursClassSchema>;

export const ElectionSchema = z.object({
    "lieu": LieuSchema,
    "causeMandat": z.union([z.null(), z.string()]),
    "refCirconscription": z.string().optional(),
});
export type Election = z.infer<typeof ElectionSchema>;

export const SuppleantsClassSchema = z.object({
    "suppleant": SuppleantSchema,
});
export type SuppleantsClass = z.infer<typeof SuppleantsClassSchema>;

export const ProfessionSchema = z.object({
    "libelleCourant": z.union([z.null(), z.string()]),
    "socProcINSEE": SocProcInseeSchema,
});
export type Profession = z.infer<typeof ProfessionSchema>;

export const MandatSchema = z.object({
    "uid": z.string(),
    "acteurRef": z.array(z.string()),
    "legislature": z.union([z.number(), z.null()]),
    "typeOrgane": TypeOrganeSchema,
    "dateDebut": z.string(),
    "datePublication": z.union([z.null(), z.string()]),
    "dateFin": z.union([z.null(), z.string()]),
    "preseance": z.union([z.number(), z.null()]),
    "nominPrincipale": z.number(),
    "infosQualite": InfosQualiteSchema,
    "organes": OrganesSchema,
    "@_xmlns:xsi": z.string(),
    "@_xsi:type": MandatXsiTypeSchema,
    "libelle": z.union([z.null(), z.string()]).optional(),
    "missionSuivanteRef": z.union([z.null(), z.string()]).optional(),
    "missionPrecedenteRef": z.union([z.null(), z.string()]).optional(),
    "suppleants": z.union([SuppleantsClassSchema, z.string()]).optional(),
    "chambre": z.null().optional(),
    "election": ElectionSchema.optional(),
    "mandature": MandatureSchema.optional(),
    "collaborateurs": z.union([z.array(z.null()), CollaborateursClassSchema, z.null()]).optional(),
});
export type Mandat = z.infer<typeof MandatSchema>;

export const MandatsSchema = z.object({
    "mandat": z.array(MandatSchema),
});
export type Mandats = z.infer<typeof MandatsSchema>;

export const ActeurClassSchema = z.object({
    "uid": UidSchema,
    "etatCivil": EtatCivilSchema,
    "profession": ProfessionSchema,
    "uri_hatvp": z.union([z.null(), z.string()]),
    "adresses": z.union([AdressesSchema, z.null()]),
    "mandats": MandatsSchema,
    "@_xmlns": z.string(),
});
export type ActeurClass = z.infer<typeof ActeurClassSchema>;

export const ActeurSchema = z.object({
    "?xml": XmlSchema,
    "acteur": ActeurClassSchema,
});
export type Acteur = z.infer<typeof ActeurSchema>;
