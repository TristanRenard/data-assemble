import * as z from "zod";


export const QualitéDeLaNominationSchema = z.enum([
    "Co-Président",
    "Membre",
    "Président",
    "Secrétaire",
    "Vice-Président",
]);
export type QualitéDeLaNomination = z.infer<typeof QualitéDeLaNominationSchema>;


export const TypeDeLOrganeSchema = z.enum([
    "GA",
    "GE",
    "GEVI",
]);
export type TypeDeLOrgane = z.infer<typeof TypeDeLOrganeSchema>;

export const MandatElementSchema = z.object({
    "Identifiant de la nomination": z.string(),
    "Identifiant du député": z.string(),
    "Prénom et nom du député": z.string(),
    "Identifiant de l'organe": z.string(),
    "Type de l'organe": TypeDeLOrganeSchema,
    "Libellé de l'organe": z.string(),
    "Début de la nomination": z.string(),
    "Fin de la nomination": z.string(),
    "Qualité de la nomination": QualitéDeLaNominationSchema,
});
export type MandatElement = z.infer<typeof MandatElementSchema>;
