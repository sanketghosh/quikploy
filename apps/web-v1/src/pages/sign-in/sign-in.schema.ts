import { z } from "zod";

export const SignInSchema = z.object({
  email: z.email("Email address is not valid."),
  password: z.string().min(9, "Minimum 9 characters needed."),
});

export type SignInFormValues = z.infer<typeof SignInSchema>;
