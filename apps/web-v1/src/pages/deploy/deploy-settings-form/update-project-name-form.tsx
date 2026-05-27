// local modules
import {
  UpdateProjectNameSchema,
  type UpdateProjectNameValue,
} from "@/pages/deploy/update-project-settings.schema";
import { updateProjectNameAction } from "@/pages/deploy/deploy.action";
import { Button, Input, PhosphorIconsSSR, Toast } from "@quikploy/ui/kumo";

// packages
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type UpdateProjectNameProps = {
  projectName: string;
  id: string;
};

export function UpdateProjectNameForm({
  id,
  projectName,
}: UpdateProjectNameProps) {
  const toast = Toast.useKumoToastManager();
  const queryClient = useQueryClient();
  // const navigate = useNavigate();

  const form = useForm<UpdateProjectNameValue>({
    resolver: zodResolver(UpdateProjectNameSchema),
    mode: "onSubmit",
    defaultValues: {
      project_name: projectName,
    },
  });

  const mutation = useMutation({
    mutationFn: updateProjectNameAction,
    onSuccess: () => {
      toast.add({
        title: "SUCCESS!",
        description: "Project name has been updated.",
      });
      queryClient.invalidateQueries({ queryKey: ["get-project", id] });
    },
    onError: () => {
      toast.add({
        title: "ERROR!",
        description: "Could not update name.",
      });
    },
  });

  function handleUpdateName(data: UpdateProjectNameValue) {
    mutation.mutate({ data, id });
  }

  return (
    <form onSubmit={form.handleSubmit(handleUpdateName)} className="space-y-4">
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

      <Button.Button
        type="submit"
        variant="primary"
        className="flex w-full items-center justify-center"
        disabled={mutation.isPending}
      >
        {mutation.isPending ? (
          <PhosphorIconsSSR.SpinnerGapIcon className="animate-spin" size={20} />
        ) : (
          "Update Project Name"
        )}
      </Button.Button>
    </form>
  );
}
