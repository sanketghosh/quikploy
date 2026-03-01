import { z } from "zod";

export const SignUpSchema = z.object({
  name: z
    .string()
    .nonempty("Must have one character at least.")
    .max(30, "Maximum 30 characters allowed."),
  email: z.email("Email address is not valid."),
  password: z.string().min(9, "Minimum 9 characters needed."),
});

export type SignUpFormValues = z.infer<typeof SignUpSchema>;
