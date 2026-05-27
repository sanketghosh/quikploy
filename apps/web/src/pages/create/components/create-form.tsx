"use client";

// packages
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

// local modules

// components
import {
  ProjectSchema,
  type ProjectFormValues,
} from "@/pages/create/project.schema";
import { useMutation } from "@tanstack/react-query";
import { projectCreateAction } from "../project.action";
import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "sonner";

export function CreateForm() {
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
      toast.success("Your app has been created.");

      console.log(res.id);
      navigate(`/deploy/${res.id}`);
    },
    onError: () => {
      toast.error("Couldn't create, something went wrong...");
    },
  });

  function handleDeployProject(data: ProjectFormValues) {
    mutation.mutate(data);
  }

  return (
    <Card className="w-full md:w-125 lg:w-150">
      <CardHeader>
        <CardTitle className="text-lg font-medium">Start Creating</CardTitle>
        <CardDescription>
          Enter your repository URL and click create project.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={form.handleSubmit(handleDeployProject)}
          className="space-y-6"
          id="create-project-form"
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
                    placeholder="Awesome App"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="repo_url"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="repo_url">Repo URL</FieldLabel>
                  <Input
                    {...field}
                    id="repo_url"
                    type="url"
                    aria-invalid={fieldState.invalid}
                    placeholder="https://repohost.io/johndoe/awesomeapp.git"
                    autoComplete="off"
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
          <Button type="submit" variant="default" disabled={mutation.isPending}>
            {mutation.isPending ? <Spinner /> : "Create"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
