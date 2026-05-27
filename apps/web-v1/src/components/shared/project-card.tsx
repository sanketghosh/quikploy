// packages
import { Link } from "react-router-dom";

// local modules
import { cn } from "@quikploy/ui/cn";
import type { ProjectDataType } from "@/types";
import { stripProtocol } from "@/utils/strip-protocol";
import { extractRepoSlug } from "@/utils/extract-repo-slug";
import { Badge, Button, PhosphorIconsSSR } from "@quikploy/ui/kumo";
import { BookmarkButton } from "@/pages/dashboard/bookmark-button";

type ProjectCardPropsType = {
  d: ProjectDataType;
};

export function ProjectCard({ d }: ProjectCardPropsType) {
  return (
    <div
      key={d.gitRepoURL + d.subdomain}
      className="border-kumo-ring/50 bg-kumo-base space-y-4 rounded-xl border p-4"
    >
      <div className="flex items-center gap-3">
        <div className="bg-kumo-brand-hover text-kumo-base flex size-10 shrink-0 items-center justify-center rounded-md text-xl font-semibold uppercase select-none">
          {d.projectName.charAt(0)}
        </div>

        <div className="leading-tight">
          <h1 className="line-clamp-1 text-lg font-semibold">
            {d.projectName}
          </h1>

          {d.deployments?.some((dep) => dep.deploymentStatus === "READY") ? (
            <Link
              to={`http://${d.customDomain || d.subdomain}.localhost:8080`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-kumo-brand-hover line-clamp-1 text-sm font-medium md:text-base"
            >
              {stripProtocol(d.customDomain ? d.customDomain : d.subdomain)}
              .localhost:8080
            </Link>
          ) : (
            <span className="text-kumo-default/50 line-clamp-1 text-sm font-medium capitalize md:text-base">
              Deployment not found or not yet deployed.
            </span>
          )}
        </div>
      </div>

      <Badge.Badge variant="secondary" className="gap-1 text-base">
        <PhosphorIconsSSR.GithubLogoIcon />
        {extractRepoSlug(d.gitRepoURL)}
      </Badge.Badge>

      <p className="text-sm">
        Created on {new Date(d.createdAt).toDateString()}
      </p>

      <div className="flex items-center justify-between">
        <Link
          to={`/deploy/${d.id}`}
          className={cn(
            Button.buttonVariants({
              size: "base",
            }),
          )}
        >
          View Deployment
        </Link>

        <BookmarkButton projectId={d.id} initialBookmarked={d.isBookmarked} />
      </div>
    </div>
  );
}
