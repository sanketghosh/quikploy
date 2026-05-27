// packages
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";

// local modules
import type { ProjectDataType } from "@/types";
import { getProject } from "@/pages/deploy/deploy.action";
import { DeployActionButtons } from "@/pages/deploy/deploy-action-buttons/deploy-action-buttons";

// components
import { Spinner } from "@/components/ui/spinner";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { DeploySettingsForm } from "@/pages/deploy/deploy-settings-form/deploy-settings-form";
import { DeploymentLogs } from "@/pages/deploy/deployment-logs";

export default function Deploy() {
  const { id } = useParams<{ id: string }>();
  const [showSettings, setShowSettings] = useState(false);

  if (!id) {
    throw new Error("Failed to get project ID in client/browser.");
  }

  const { data, isError, error, isLoading } = useQuery<ProjectDataType>({
    queryKey: ["get-project", id],
    queryFn: () => getProject(id),
    retry: 1,
    staleTime: 2000,
  });

  if (isError) {
    return <h2>{error.message}</h2>;
  }

  if (isLoading) {
    return <Spinner />;
  }

  // Find the latest deployment or active deployment to show logs for
  const latestDeploymentObj = data?.deployments?.[data.deployments.length - 1];
  const activeDeploymentId = latestDeploymentObj?.id;

  return (
    <div className="mx-auto max-w-5xl space-y-10">
      <Card>
        <CardHeader>
          <CardTitle>{data?.projectName}</CardTitle>
          <CardDescription>
            {data?.deployments?.some(
              (dep) => dep.deploymentStatus === "READY",
            ) ? (
              <Link
                to={`http://${data?.customDomain ? data.customDomain : data?.subdomain}.localhost:8080`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-kumo-brand-hover text-base font-medium hover:underline hover:underline-offset-4 md:text-lg"
              >
                {data?.customDomain ? data.customDomain : data?.subdomain}
                .localhost:8080
              </Link>
            ) : (
              <span className="text-kumo-default/50 line-clamp-1 text-sm font-medium capitalize md:text-base">
                Deployment not found or not yet deployed.
              </span>
            )}
          </CardDescription>
        </CardHeader>

        <CardContent>
          <Link
            to={data?.gitRepoURL!}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium hover:underline hover:underline-offset-4 md:text-base"
          >
            {data?.gitRepoURL}
          </Link>
          <p className="text-muted-foreground mt-2 text-xs uppercase">
            Project created on {new Date(data?.createdAt!).toDateString()}
          </p>
        </CardContent>
        <CardFooter>
          <DeployActionButtons
            projectId={data?.id!}
            setShowSettings={setShowSettings}
            showSettings={showSettings}
          />
          {activeDeploymentId && (
            <DeploymentLogs deploymentId={activeDeploymentId} />
          )}
        </CardFooter>
      </Card>
      {showSettings && (
        <DeploySettingsForm
          currentdomain={
            data?.customDomain! ? data.customDomain! : data?.subdomain!
          }
          project_name={data?.projectName!}
          id={id}
          setShowSettings={setShowSettings}
        />
      )}
    </div>
  );
}
