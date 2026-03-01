import type { ProjectDataType } from "@/data/project-data";
import { extractRepoSlug } from "@/utils/extract-repo-slug";
import { stripProtocol } from "@/utils/strip-protocol";
import { Badge, Button, PhosphorIconsSSR } from "@quikploy/ui/kumo";
import { Link } from "react-router-dom";

type ProjectCardPropsType = {
  d: ProjectDataType;
};

export function ProjectCard({ d }: ProjectCardPropsType) {
  return (
    <div
      key={d.githubURL + d.appURL}
      className="border-kumo-ring/50 space-y-4 rounded-md border p-4"
    >
      <div className="flex items-center gap-3">
        <div className="bg-kumo-brand-hover text-kumo-base flex size-10 shrink-0 items-center justify-center rounded-md text-xl font-semibold uppercase select-none">
          {d.appName.charAt(0)}
        </div>
        <div className="leading-tight">
          <h1 className="line-clamp-1 text-lg font-semibold">{d.appName}</h1>
          <Link
            to={d.appURL}
            className="text-kumo-brand-hover line-clamp-1 text-base font-medium"
          >
            {stripProtocol(d.appURL)}
          </Link>
        </div>
      </div>
      <Badge.Badge variant="secondary" className="gap-1 text-base">
        <PhosphorIconsSSR.GithubLogoIcon />
        {extractRepoSlug(d.githubURL)}
      </Badge.Badge>

      <p className="text-sm">
        Last deployed on {d.lastDeployedDate.toLocaleDateString()}
      </p>

      <div className="flex items-center justify-between">
        <Button.Button>View Deployment</Button.Button>

        <Button.Button
          shape="square"
          aria-label="square-btn-star"
          icon={<PhosphorIconsSSR.StarIcon size={18} />}
        />
      </div>
    </div>
  );
}
