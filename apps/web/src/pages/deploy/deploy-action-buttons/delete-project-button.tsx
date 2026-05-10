import { useMutation } from "@tanstack/react-query";
import { deleteProjectAction } from "../deploy.action";
import { Button, PhosphorIconsSSR } from "@quikploy/ui/kumo";
import type { DeploymentStatusType } from "@/types";

type DeleteProjectButtonProps = {
  projectId: string;
};

export function DeleteProjectButton({ projectId }: DeleteProjectButtonProps) {
  const mutation = useMutation({
    mutationFn: deleteProjectAction,
    onSuccess: (d) => {
      console.log(d.message);
    },
    onError: () => {
      console.log("Something went wrong.");
    },
  });

  function handleDeleteProject() {
    mutation.mutate(projectId);
  }

  return (
    <Button.Button
      onClick={handleDeleteProject}
      variant="destructive"
      shape="square"
      disabled={mutation.isPending}
      aria-label="delete-project-btn"
    >
      {mutation.isPending ? (
        <PhosphorIconsSSR.SpinnerIcon size={18} />
      ) : (
        <PhosphorIconsSSR.TrashIcon size={18} />
      )}
    </Button.Button>
  );
}
