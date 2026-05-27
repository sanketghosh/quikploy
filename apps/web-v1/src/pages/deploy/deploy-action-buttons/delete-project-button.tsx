// packages
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";

// local modules
import { Button, PhosphorIconsSSR, Toast } from "@quikploy/ui/kumo";
import { deleteProjectAction } from "@/pages/deploy/deploy.action";

type DeleteProjectButtonProps = {
  projectId: string;
};

export function DeleteProjectButton({ projectId }: DeleteProjectButtonProps) {
  const queryClient = useQueryClient();
  const toast = Toast.useKumoToastManager();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: deleteProjectAction,
    onSuccess: async (d) => {
      console.log(d.message);
      toast.add({
        title: "SUCCESS!",
        description: "Project has been deleted.",
      });
      navigate("/dashboard");
      await queryClient.invalidateQueries({
        queryKey: ["get-projects", "get-project", projectId],
      });
    },
    onError: () => {
      console.log("Something went wrong.");
      toast.add({
        title: "ERROR!",
        description: "Failed to delete project.",
      });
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
