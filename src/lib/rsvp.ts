import { z } from "zod";

export const rsvpDays = [
  { value: "16", label: "Mercredi 16 décembre — Cérémonie d’ouverture et cocktail à 16 h" },
  { value: "17", label: "Jeudi 17 décembre — Exposition de 9 h à 20 h" },
  { value: "18", label: "Vendredi 18 décembre — Exposition de 9 h à 20 h" },
  { value: "19", label: "Samedi 19 décembre — Exposition de 9 h à 20 h" },
];

export const maxCompanions = 10;

export const rsvpSchema = z.object({
  name: z.string().trim().min(1).max(160),
  days: z
    .array(z.enum(["16", "17", "18", "19"]))
    .min(1)
    .max(4),
  companions: z.number().int().min(0).max(maxCompanions),
});
