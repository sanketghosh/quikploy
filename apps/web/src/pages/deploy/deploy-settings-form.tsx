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
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import {
  DeploySettingsSchema,
  type DeploySettingsFormValues,
} from "./deploy-settings.schema";
import { updateDeploySettings } from "./deploy.action";

type DeploySettingsFormPropsType = {
  project_name: string;
  currentDomain: string;
  id: string;
};

export function DeploySettingsForm({
  currentDomain,
  project_name,
  id,
}: DeploySettingsFormPropsType) {
  const toast = Toast.useKumoToastManager();
  const queryClient = useQueryClient();
  // const navigate = useNavigate();

  const form = useForm<DeploySettingsFormValues>({
    resolver: zodResolver(DeploySettingsSchema),
    mode: "onSubmit",
    defaultValues: {
      project_name: project_name,
      customdomain: currentDomain,
    },
  });

  const mutation = useMutation({
    mutationFn: updateDeploySettings,
    onSuccess: () => {
      toast.add({
        title: "SUCCESS!",
        description: "Project metadata has been updated.",
      });
      queryClient.invalidateQueries({ queryKey: ["get-project", id] });
    },
    onError: () => {
      toast.add({
        title: "ERROR!",
        description: "Could not update metadata.",
      });
    },
  });

  function handleDeployProject(data: DeploySettingsFormValues) {
    mutation.mutate({ data, id });
  }

  return (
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
        name="customdomain"
        render={({ field }) => (
          <Input.Input
            {...field}
            type="text"
            label="Custom Domain"
            placeholder="my-custom-domain"
            description="Custom domain should be available."
            error={form.formState.errors.customdomain?.message}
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
          <PhosphorIconsSSR.SpinnerGapIcon className="animate-spin" size={20} />
        ) : (
          "Update Settings"
        )}
      </Button.Button>
    </form>
  );
}
