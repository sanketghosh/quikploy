// local modules
import {
  UpdateProjectNameSchema,
  type UpdateProjectNameValue,
} from "@/pages/deploy/update-project-settings.schema";
import { updateProjectNameAction } from "@/pages/deploy/deploy.action";

// packages
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

type UpdateProjectNameProps = {
  projectName: string;
  id: string;
};

export function UpdateProjectNameForm({
  id,
  projectName,
}: UpdateProjectNameProps) {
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
      toast.success("Project name has been updated.");
      queryClient.invalidateQueries({ queryKey: ["get-project", id] });
    },
    onError: () => {
      toast.error("Could not update name.");
    },
  });

  function handleUpdateName(data: UpdateProjectNameValue) {
    mutation.mutate({ data, id });
  }

  return (
    <form
      onSubmit={form.handleSubmit(handleUpdateName)}
      className="space-y-4"
      id="project-name-update-form"
    >
      <FieldGroup>
        <Controller
          name="project_name"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="project_name">Project Name</FieldLabel>
              <Input
                {...field}
                id="project_name"
                type="text"
                aria-invalid={fieldState.invalid}
                placeholder="own-domain"
                autoComplete="off"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldGroup>

      <Button type="submit" variant="default" disabled={mutation.isPending}>
        {mutation.isPending ? <Spinner /> : "Update Project Name"}
      </Button>
    </form>
  );
}
