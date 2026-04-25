// packages
import { useState } from "react";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

// local modules
import type { ProjectDataType } from "@/types";
import { getProject } from "@/pages/deploy/deploy.action";
import { Button, PhosphorIconsSSR } from "@quikploy/ui/kumo";

// components
import { DeploySettingsForm } from "@/pages/deploy/deploy-settings-form";
import { DeployButton } from "./deploy-button";
import { DeleteProjectButton } from "./delete-project-button";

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
      <div className="bg-kumo-interact/30 border-kumo-interact w-full space-y-2 rounded-md border p-4">
        <h1 className="text-xl font-semibold md:text-2xl">
          {data?.projectName}
        </h1>
        <p className="text-kumo-brand-hover text-sm font-medium md:text-base">
          {data?.customDomain ? data.customDomain : data?.subdomain}
        </p>
        <p>{data?.gitRepoURL}</p>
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
          <DeployButton projectId={data?.id!} />
          <DeleteProjectButton projectId={data?.id!} />
        </div>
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
