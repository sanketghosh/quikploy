// packages
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// local modules
import {
  UpdateCustomDomainSchema,
  type UpdateCustomDomainValue,
} from "@/pages/deploy/update-project-settings.schema";
import { Button, Input, PhosphorIconsSSR, Toast } from "@quikploy/ui/kumo";
import { updateProjectCustomDomainAction } from "@/pages/deploy/deploy.action";

type UpdateCustomDomainProps = {
  customdomain: string;
  id: string;
};

export function UpdateCustomDomainForm({
  id,
  customdomain,
}: UpdateCustomDomainProps) {
  const toast = Toast.useKumoToastManager();
  const queryClient = useQueryClient();
  // const navigate = useNavigate();

  const form = useForm<UpdateCustomDomainValue>({
    resolver: zodResolver(UpdateCustomDomainSchema),
    mode: "onSubmit",
    defaultValues: {
      customdomain: customdomain,
    },
  });

  const mutation = useMutation({
    mutationFn: updateProjectCustomDomainAction,
    onSuccess: (data) => {
      toast.add({
        title: "SUCCESS!",
        description: data.message,
      });
      queryClient.invalidateQueries({ queryKey: ["get-project", id] });
    },
    onError: (error: Error) => {
      toast.add({
        title: "ERROR!",
        description: error.message,
      });
    },
  });

  function handleUpdateCustomDomain(data: UpdateCustomDomainValue) {
    mutation.mutate({ data, id });
  }

  return (
    <form
      onSubmit={form.handleSubmit(handleUpdateCustomDomain)}
      className="space-y-4"
    >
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
          "Update Custom Domain"
        )}
      </Button.Button>
    </form>
  );
}
