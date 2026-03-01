"use client";

// components
import { Input, Button, Toast, PhosphorIconsSSR } from "@quikploy/ui/kumo";

// local modules
import { cn } from "@quikploy/ui/cn";
import { type SignInFormValues, SignInSchema } from "./sign-in.schema";

// packages
import { Link, useNavigate } from "react-router-dom";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AuthCard } from "@/components/auth-card";
import { signInAction } from "./sign-in.action";
import { useMutation } from "@tanstack/react-query";

export function SignIn() {
  const toast = Toast.useKumoToastManager();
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
      toast.add({
        title: "SUCCESS!",
        description: "You have been signed in.",
      });
      navigate("/");
    },
    onError: () => {
      toast.add({
        title: "FAILED!",
        description: "Failed to sign in. Something went wrong!",
      });
    },
  });

  function handleSignIn(data: SignInFormValues) {
    mutation.mutate(data);
  }

  return (
    <AuthCard>
      <form onSubmit={form.handleSubmit(handleSignIn)} className="space-y-4">
        <Controller
          control={form.control}
          name="email"
          render={({ field }) => (
            <Input.Input
              {...field}
              label="Email"
              type="email"
              placeholder="you@example.com"
              description="Must be a valid email."
              error={form.formState.errors.email?.message}
              disabled={mutation.isPending}
            />
          )}
        />
        <Controller
          control={form.control}
          name="password"
          render={({ field }) => (
            <Input.Input
              {...field}
              type="password"
              label="Password"
              placeholder="Dsj2238nklA66"
              description="Minimum six characters required."
              error={form.formState.errors.password?.message}
              disabled={mutation.isPending}
            />
          )}
        />
        <Button.Button
          type="submit"
          variant="primary"
          className="flex w-full items-center justify-center"
          disabled={mutation.isPending}
        >
          {mutation.isPending ? (
            <PhosphorIconsSSR.SpinnerGapIcon
              className="animate-spin"
              size={20}
            />
          ) : (
            "Sign In"
          )}
        </Button.Button>
      </form>
      <Link
        to={"/sign-up"}
        className={cn(
          Button.buttonVariants({ variant: "secondary" }),
          "flex w-full items-center justify-center",
        )}
      >
        Do not have an account ? Sign Up
      </Link>
    </AuthCard>
  );
}
