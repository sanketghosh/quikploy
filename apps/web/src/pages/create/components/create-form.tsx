"use client";

// packages
import { type Dispatch, type SetStateAction } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// local modules

// components
import {
  ProjectSchema,
  type ProjectFormValues,
} from "@/pages/create/project.schema";
import {
  Button,
  Input,
  LayerCard,
  PhosphorIconsSSR,
  Toast,
} from "@quikploy/ui/kumo";
import { useMutation } from "@tanstack/react-query";
import { projectCreateAction } from "../project.action";
import { useNavigate } from "react-router-dom";

export function CreateForm() {
  const toast = Toast.useKumoToastManager();
  const navigate = useNavigate();

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(ProjectSchema),
    mode: "onSubmit",
    defaultValues: {
      project_name: "",
      repo_url: "",
    },
  });

  const mutation = useMutation({
    mutationFn: projectCreateAction,
    onSuccess: (res) => {
      toast.add({
        title: "SUCCESS!",
        description: "Your app has been deployed.",
      });

      console.log(res.id);
      navigate(`/deploy/${res.id}`);
    },
    onError: () => {
      toast.add({
        title: "ERROR!",
        description: "Deployment has been failed..",
      });
    },
  });

  function handleDeployProject(data: ProjectFormValues) {
    mutation.mutate(data);
  }

  return (
    <LayerCard.LayerCard className="w-full md:w-125 lg:w-150">
      <LayerCard.LayerCard.Secondary>
        <div className="space-y-1">
          <h2 className="text-lg font-medium">Start Creating</h2>
          <p>Enter your repository URL and click create project.</p>
        </div>
      </LayerCard.LayerCard.Secondary>
      <LayerCard.LayerCard.Primary>
        <form
          onSubmit={form.handleSubmit(handleDeployProject)}
          className="space-y-4"
        >
          <Controller
            control={form.control}
            name="project_name"
            render={({ field }) => (
              <Input.Input
                {...field}
                type="text"
                label="Project Name"
                placeholder="Cool Project"
                description="Project named should be filled."
                error={form.formState.errors.project_name?.message}
                disabled={mutation.isPending}
              />
            )}
          />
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
              "Create"
            )}
          </Button.Button>
        </form>
      </LayerCard.LayerCard.Primary>
    </LayerCard.LayerCard>
  );
}
