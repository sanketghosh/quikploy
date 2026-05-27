// packages
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// local modules
import {
  UpdateCustomDomainSchema,
  type UpdateCustomDomainValue,
} from "@/pages/deploy/update-project-settings.schema";
import { updateProjectCustomDomainAction } from "@/pages/deploy/deploy.action";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

type UpdateCustomDomainProps = {
  customdomain: string;
  id: string;
};

export function UpdateCustomDomainForm({
  id,
  customdomain,
}: UpdateCustomDomainProps) {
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
      toast.success(data.message);
      queryClient.invalidateQueries({ queryKey: ["get-project", id] });
    },
    onError: (error: Error) => {
      toast.error(error.message);
    },
  });

  function handleUpdateCustomDomain(data: UpdateCustomDomainValue) {
    mutation.mutate({ data, id });
  }

  return (
    <form
      onSubmit={form.handleSubmit(handleUpdateCustomDomain)}
      className="space-y-4"
      id="custom-domain-update-form"
    >
      <FieldGroup>
        <Controller
          name="customdomain"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="customdomain">Custom Domain</FieldLabel>
              <Input
                {...field}
                id="customdomain"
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
        {mutation.isPending ? <Spinner /> : "Update Custom Domain"}
      </Button>
    </form>
  );
}
