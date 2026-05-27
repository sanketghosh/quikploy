// packages
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IconLoader2, IconTrash } from "@tabler/icons-react";

// local modules
import { deleteProjectAction } from "@/pages/deploy/deploy.action";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

type DeleteProjectButtonProps = {
  projectId: string;
};

export function DeleteProjectButton({ projectId }: DeleteProjectButtonProps) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: deleteProjectAction,
    onSuccess: async (d) => {
      console.log(d.message);
      toast.success("Project has been deleted.");
      navigate("/dashboard");
      await queryClient.invalidateQueries({
        queryKey: ["get-projects", "get-project", projectId],
      });
    },
    onError: () => {
      console.log("Something went wrong.");
      toast.error("Failed to delete project.");
    },
  });

  function handleDeleteProject() {
    mutation.mutate(projectId);
  }

  return (
    <Button
      onClick={handleDeleteProject}
      disabled={mutation.isPending}
      aria-label="delete-project-btn"
      size={"icon"}
      variant={"destructive"}
    >
      {mutation.isPending ? <Spinner /> : <IconTrash className="size-5" />}
    </Button>
  );
}
