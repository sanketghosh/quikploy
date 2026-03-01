"use client";

// packages
import { useTransition } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// local modules

// components
import {
  DeploySchema,
  type DeployFormValues,
} from "@/pages/deploy/deploy.schema";
import { Button, Input, LayerCard, PhosphorIconsSSR } from "@quikploy/ui/kumo";

export function DeployForm() {
  const [pending, startTransition] = useTransition();

  const form = useForm<DeployFormValues>({
    resolver: zodResolver(DeploySchema),
    mode: "onSubmit",
    defaultValues: {
      repo_url: "",
    },
  });

  function handleDeployProject(data: DeployFormValues) {
    console.log(data);
  }

  return (
    <div className="w-full">
      <LayerCard.LayerCard className="w-full">
        <LayerCard.LayerCard.Secondary>
          <div className="space-y-1">
            <h2 className="text-lg font-medium">Start Deploying</h2>
            <p>Enter your repository URL and click deployment.</p>
          </div>
        </LayerCard.LayerCard.Secondary>
        <LayerCard.LayerCard.Primary>
          <form
            onSubmit={form.handleSubmit(handleDeployProject)}
            className="space-y-4"
          >
            <Controller
              control={form.control}
              name="repo_url"
              render={({ field }) => (
                <Input.Input
                  {...field}
                  type="url"
                  label="Repository URL"
                  placeholder="https://githost.com/username/reponame"
                  description="Must be a valid GitHub/GitLab URL."
                  error={form.formState.errors.repo_url?.message}
                  disabled={pending}
                />
              )}
            />
            <Button.Button
              type="submit"
              variant="primary"
              className="flex w-full items-center justify-center"
              disabled={pending}
            >
              {pending ? (
                <PhosphorIconsSSR.SpinnerGapIcon
                  className="animate-spin"
                  size={20}
                />
              ) : (
                "Deploy"
              )}
            </Button.Button>
          </form>
        </LayerCard.LayerCard.Primary>
      </LayerCard.LayerCard>
    </div>
  );
}
