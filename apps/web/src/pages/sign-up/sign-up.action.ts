// local modules
import {
  SignUpSchema,
  type SignUpFormValues,
} from "@/pages/sign-up/sign-up.schema";
import { authClient } from "@/lib/auth-client";
import { AxiosAPI } from "@/lib/axios-api";

export const signUpAction = async (payload: SignUpFormValues) => {
  const parsed = SignUpSchema.safeParse(payload);

  if (!parsed.success) {
    throw new Error(parsed.error.issues[0]?.message ?? "Not a valid input.");
  }

  const { name, email, password } = parsed.data;

  console.log("@@SIGN UP PAYLOAD: ", { name, email, password });

  /*  const res = await authClient.signUp.email({
    name: name,
    email: email,
    password: password,
    image: "",
    callbackURL: "/dashboard",
  }); */

  const res = await AxiosAPI.post("/api/auth/sign-up/email", payload);
  /* 
  if (!res || res?.error) {
    throw new Error(res?.error?.message ?? "Signup failed. Please try again.");
  } */

  return res;
};
