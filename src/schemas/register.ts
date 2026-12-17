import { z } from "zod";

export const registerSchema = z.object({
  username: z.string().trim()
    .min(3, "Au moins 3 caractères")
    .max(20, "Au plus 20 caractères")
    .regex(/^[a-z0-9_]+$/i, "Lettres, chiffres et _ uniquement"),
  displayName: z.string().trim()
    .min(1, "Indiquez un nom affiché")
    .max(40, "Au plus 40 caractères"),
  password: z.string().min(6, "Au moins 6 caractères"),
});
