// packages
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";

// local modules
import type { ProjectDataType } from "@/types";
import { getProject } from "@/pages/deploy/deploy.action";
import { PhosphorIconsSSR } from "@quikploy/ui/kumo";

// components
import { DeploySettingsForm } from "@/pages/deploy/deploy-settings-form";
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
      <div className="border-kumo-interact bg-kumo-interact/15 w-full rounded-md border p-4">
        <h1 className="text-xl font-bold">{data?.projectName}</h1>
        <div className="my-4 flex flex-col space-y-1 text-sm">
          <Link
            to={`http://${data?.customDomain ? data.customDomain : data?.subdomain}.localhost:8080`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-kumo-brand-hover text-base font-medium hover:underline hover:underline-offset-4 md:text-lg"
          >
            {data?.customDomain ? data.customDomain : data?.subdomain}
            .localhost:8080
          </Link>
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
        <div className="bg-kumo-interact/30 border-kumo-interact w-full space-y-2 rounded-md border p-4">
          <DeploySettingsForm
            currentDomain={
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
