// local modules
import {
  SignInSchema,
  type SignInFormValues,
} from "@/pages/sign-in/sign-in.schema";
import { authClient } from "@/lib/auth-client";

export const signInAction = async (payload: SignInFormValues) => {
  const parsed = SignInSchema.safeParse(payload);

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Not a valid input.");
  }

  const { email, password } = parsed.data;

  const res = await authClient.signIn.email({
    email: email,
    password: password,
    rememberMe: true,
    callbackURL: "/dashboard",
  });
  return res;
};
