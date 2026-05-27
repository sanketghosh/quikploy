// packages
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { IconPlane, IconRipple, IconRocket } from "@tabler/icons-react";

// local modules
import type { DeploymentStatusType } from "@/types";
import { deployProjectAction } from "@/pages/deploy/deploy.action";
import { Button } from "@/components/ui/button";

type DeployButtonProps = {
  projectId: string;
  deploymentStatus: DeploymentStatusType;
};

export function DeployButton({
  projectId,
  deploymentStatus,
}: DeployButtonProps) {
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: deployProjectAction,
    onSuccess: (d) => {
      console.log(d?.message);
      queryClient.invalidateQueries({ queryKey: ["get-project", projectId] });
      queryClient.invalidateQueries({
        queryKey: ["get-deployment-status", projectId],
      });
    },
    onError: (error) => {
      console.error("Deployment failed:", error);
    },
  });

  function handleDeploy() {
    mutation.mutate(projectId);
  }

  return (
    <Button onClick={handleDeploy} disabled={mutation.isPending}>
      {mutation.isPending ? (
        "Deploying..."
      ) : (
        <>{deploymentStatus === "READY" ? "Deploy Again" : "Deploy Project"}</>
      )}
      <IconRocket className="size-5" />
    </Button>
  );
}
