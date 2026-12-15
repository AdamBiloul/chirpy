import { z } from "zod";

export const ContactSchema = z.object({
  email: z.email("Email invalide"),

  message: z.string()
    .trim()
    .min(10, "Au moins 10 caractères"),

  newsletter: z.boolean().default(false),
});

export type Contact = z.infer<typeof ContactSchema>;

export type ContactInput = z.input<typeof ContactSchema>;

const res = ContactSchema.safeParse({
  email: "pas-un-email",
  message: "court",
});

if (res.success) {
  console.log(res.data);
} else {
  console.log(
    res.error.issues.map((issue) => issue.message)
  );
}