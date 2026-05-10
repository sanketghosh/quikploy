// packages
import { useQuery } from "@tanstack/react-query";

// local modules
import type { LatestDeploymentStatusType } from "@/types";
import { Button, Loader, PhosphorIconsSSR } from "@quikploy/ui/kumo";
import { getLatestDeploymentStatus } from "@/pages/deploy/deploy.action";
import { DeployButton } from "@/pages/deploy/deploy-action-buttons/deploy-button";
import { DeleteProjectButton } from "@/pages/deploy/deploy-action-buttons/delete-project-button";

// components

type DeployActionButtonsProps = {
  setShowSettings: React.Dispatch<React.SetStateAction<boolean>>;
  showSettings: boolean;
  projectId: string;
};

export function DeployActionButtons({
  setShowSettings,
  showSettings,
  projectId,
}: DeployActionButtonsProps) {
  const { data, isError, error, isLoading } =
    useQuery<LatestDeploymentStatusType>({
      queryKey: ["get-deployment-status", projectId],
      queryFn: () => getLatestDeploymentStatus(projectId),
      retry: 1,
      staleTime: 2000,
    });

  if (isError) {
    return (
      <p className="text-kumo-danger text-sm font-medium">{error.message}</p>
    );
  }

  // console.log(data?.deploymentStatus);

  return (
    <div>
      {isLoading ? (
        <Loader.Loader />
      ) : (
        <div>
          <div className="flex items-center gap-2">
            <Button.Button
              variant={showSettings ? "secondary-destructive" : "secondary"}
              size="base"
              shape="square"
              aria-label="project-settings"
              onClick={() => setShowSettings(!showSettings)}
              type="button"
            >
              <PhosphorIconsSSR.GearIcon size={18} />
            </Button.Button>
            <DeployButton
              projectId={projectId}
              deploymentStatus={data?.deploymentStatus!}
            />
            <DeleteProjectButton projectId={projectId} />
          </div>
          {data?.deploymentStatus === "READY" && (
            <div className="mt-4 space-y-1">
              <p className="text-base md:text-lg">
                Last deployed {new Date(data?.createdAt).toLocaleDateString()}
              </p>
              <p className="text-kumo-subtle mt-2 text-sm leading-tight sm:text-base">
                Your project has already been deployed, if you want to deploy
                new changes just push your changes to your repo and deploy
                again.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
