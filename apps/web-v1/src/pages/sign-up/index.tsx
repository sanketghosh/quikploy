"use client";

// packages
import { Link, useNavigate } from "react-router-dom";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";

// local modules
import { cn } from "@quikploy/ui/cn";

// components
import { PhosphorIconsSSR, Input, Button, Toast } from "@quikploy/ui/kumo";
import { SignUpSchema, type SignUpFormValues } from "./sign-up.schema";
import { useMutation } from "@tanstack/react-query";
import { signUpAction } from "./sign-up.action";
import { AuthCard } from "@/components/auth-card";

export function SignUp() {
  const toast = Toast.useKumoToastManager();
  const navigate = useNavigate();

  const form = useForm<SignUpFormValues>({
    resolver: zodResolver(SignUpSchema),
    mode: "onSubmit",
    defaultValues: {
      email: "",
      name: "",
      password: "",
    },
  });

  const mutation = useMutation({
    mutationFn: signUpAction,
    onSuccess: () => {
      toast.add({
        title: "SUCCESS!",
        description: "You have been signed in.",
      });
      setInterval(() => {}, 1000);
      navigate("/dashboard");
    },
    onError: (error) => {
      toast.add({
        title: "FAILED!",
        description: error.message,
      });
    },
  });

  const signUpHandler = (data: SignUpFormValues) => {
    mutation.mutate(data);
  };

  return (
    <AuthCard>
      <form onSubmit={form.handleSubmit(signUpHandler)} className="space-y-4">
        <Controller
          control={form.control}
          name="name"
          render={({ field }) => (
            <Input.Input
              {...field}
              label="Name"
              type="text"
              placeholder="John Doe"
              description="At least one characters need."
              error={form.formState.errors.name?.message}
              disabled={mutation.isPending}
            />
          )}
        />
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
            "Sign Up"
          )}
        </Button.Button>
      </form>
      <Link
        to={"/sign-in"}
        className={cn(
          Button.buttonVariants({ variant: "secondary" }),
          "flex w-full items-center justify-center",
        )}
      >
        Already have an account ? Sign In
      </Link>
    </AuthCard>
  );
}
