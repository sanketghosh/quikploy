import type { ProjectDataType } from "@/types";
import { extractRepoSlug } from "@/utils/extract-repo-slug";
import { stripProtocol } from "@/utils/strip-protocol";
import { cn } from "@quikploy/ui/cn";
import { Badge, Button, PhosphorIconsSSR } from "@quikploy/ui/kumo";
import { Link } from "react-router-dom";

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
          <Link
            to={d.subdomain}
            className="text-kumo-brand-hover line-clamp-1 text-sm font-medium md:text-base"
          >
            {stripProtocol(d.customDomain ? d.customDomain : d.subdomain)}
            .quikploy.com
          </Link>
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
        {/* <Button.Button>View Deployment</Button.Button> */}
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

        <Button.Button
          shape="square"
          aria-label="square-btn-star"
          icon={<PhosphorIconsSSR.StarIcon size={18} />}
        />
      </div>
    </div>
  );
}
