// packages
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

// components
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { AuthCard } from "@/components/shared/auth-card";

// local modules
import {
  type SignInFormValues,
  SignInSchema,
} from "@/pages/sign-in/sign-in.schema";
import { signInAction } from "@/pages/sign-in/sign-in.action";
import { Spinner } from "@/components/ui/spinner";

export function SignIn() {
  const navigate = useNavigate();

  const form = useForm<SignInFormValues>({
    resolver: zodResolver(SignInSchema),
    mode: "onSubmit",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const mutation = useMutation({
    mutationFn: signInAction,
    onSuccess: () => {
      toast.success("You have been signed in.");
      navigate("/");
    },

    onError: () => {
      toast.error("Failed to sign in. Something went wrong!");
    },
  });

  function handleSignIn(data: SignInFormValues) {
    mutation.mutate(data);
  }

  return (
    <AuthCard
      cardTitle="Quikploy Sign-In"
      cardDesc="Enter your credentials to sign-in and continue."
      linkText="Don't have an account ? Sign-up"
      url="/sign-up"
    >
      <form
        onSubmit={form.handleSubmit(handleSignIn)}
        className="space-y-6"
        id="signin-form"
      >
        <FieldGroup>
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  {...field}
                  id="email"
                  type="email"
                  aria-invalid={fieldState.invalid}
                  placeholder="johndoe@mail.com"
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="password"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  {...field}
                  id="password"
                  type="password"
                  aria-invalid={fieldState.invalid}
                  placeholder="e9136aff115ac9e65c72"
                  autoComplete="off"
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
        <Button type="submit" className="w-full" disabled={mutation.isPending}>
          {mutation.isPending ? <Spinner /> : "Sign In"}
        </Button>
      </form>
    </AuthCard>
  );
}
