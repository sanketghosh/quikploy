// packages
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";

// local modules
import type { ProjectDataType } from "@/types";
import { PhosphorIconsSSR } from "@quikploy/ui/kumo";
import { getProject } from "@/pages/deploy/deploy.action";

// components
import { DeploySettingsForm } from "@/pages/deploy/deploy-settings-form/deploy-settings-form";
import { DeployActionButtons } from "@/pages/deploy/deploy-action-buttons/deploy-action-buttons";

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
    return <PhosphorIconsSSR.SpinnerIcon size={20} />;
  }

  // console.log(data);

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <div className="bg-kumo-base border-kumo-ring/50 w-full rounded-xl border p-4">
        <h1 className="text-xl font-bold">{data?.projectName}</h1>
        <div className="my-4 flex flex-col space-y-1 text-sm">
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
          <Link
            to={data?.gitRepoURL!}
            target="_blank"
            rel="noopener noreferrer"
            className="text-kumo-default text-sm hover:underline hover:underline-offset-4 md:text-base"
          >
            {data?.gitRepoURL}
          </Link>
        </div>
        <DeployActionButtons
          projectId={data?.id!}
          setShowSettings={setShowSettings}
          showSettings={showSettings}
        />
      </div>
      {showSettings && (
        <div className="bg-kumo-base border-kumo-ring/50 w-full space-y-2 rounded-xl border p-4">
          <DeploySettingsForm
            currentdomain={
              data?.customDomain! ? data.customDomain! : data?.subdomain!
            }
            project_name={data?.projectName!}
            id={id}
          />
        </div>
      )}
    </div>
  );
}

/**
 Well now I wanna fix the frontend, the way i am receiving and displaying data and all, For example now I have to create project then go to the project and deploy. For that reason can't show the deployed URL untill its done also the deployment status in deploy page. Maybe do it in the best way possible, a better UX. Where the workflow for the user will be more easier, Also if no active deployment is there on visiting that url (eg. xyz-app.localhost:8080) it will actually show a not avaialable page. Overall try to make the user experience better.
 */
