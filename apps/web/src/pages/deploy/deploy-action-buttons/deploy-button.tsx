// packages
import { useMutation } from "@tanstack/react-query";

// local modules
import type { DeploymentStatusType } from "@/types";
import { Button, PhosphorIconsSSR } from "@quikploy/ui/kumo";
import { deployProjectAction } from "@/pages/deploy/deploy.action";

type DeployButtonProps = {
  projectId: string;
  deploymentStatus: DeploymentStatusType;
};

export function DeployButton({
  projectId,
  deploymentStatus,
}: DeployButtonProps) {
  const mutation = useMutation({
    mutationFn: deployProjectAction,
    onSuccess: (d) => {
      console.log(d?.message);
    },
    onError: (error) => {
      console.error("Deployment failed:", error);
    },
  });

  function handleDeploy() {
    mutation.mutate(projectId);
  }

  return (
    <Button.Button
      onClick={handleDeploy}
      variant="primary"
      disabled={mutation.isPending}
    >
      {mutation.isPending ? (
        "Deploying..."
      ) : (
        <>{deploymentStatus === "READY" ? "Deploy Again" : "Deploy Project"}</>
      )}
      <PhosphorIconsSSR.LightningIcon size={18} />
    </Button.Button>
  );
}
