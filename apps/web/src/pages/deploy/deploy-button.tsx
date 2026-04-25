import { Button, PhosphorIconsSSR } from "@quikploy/ui/kumo";
import { useMutation } from "@tanstack/react-query";
import { deployProjectAction } from "./deploy.action";

type DeployButtonProps = {
  projectId: string;
};

export function DeployButton({ projectId }: DeployButtonProps) {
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
      {mutation.isPending ? "Deploying..." : "Deploy Project"}
      <PhosphorIconsSSR.LightningIcon size={18} />
    </Button.Button>
  );
}
