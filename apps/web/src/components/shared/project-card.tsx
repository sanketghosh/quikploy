// packages
import { Link } from "react-router-dom";
import { IconBrandGithub, IconWorld } from "@tabler/icons-react";

// local modules
import { cn } from "@/lib/utils";
import type { ProjectDataType } from "@/types";
import { stripProtocol } from "@/utils/strip-protocol";
import { extractRepoSlug } from "@/utils/extract-repo-slug";

// components
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { BookmarkButton } from "@/pages/dashboard/bookmark-button";

type ProjectCardPropsType = {
  d: ProjectDataType;
};

export function ProjectCard({ d }: ProjectCardPropsType) {
  const isDeployed = d.deployments?.some(
    (dep) => dep.deploymentStatus === "READY",
  );

  const domain = d.customDomain || `${d.subdomain}.localhost:8080`;

  return (
    <Card>
      <CardHeader>
        <CardTitle>{d.projectName}</CardTitle>
        <CardDescription>
          {isDeployed ? (
            <Link
              to={`http://${domain}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-base-content/60 hover:text-primary flex items-center gap-1 text-sm transition-colors"
            >
              <IconWorld size={14} />
              <span className="truncate">{stripProtocol(domain)}</span>
            </Link>
          ) : (
            <p className="text-base-content/40 text-sm">Not deployed yet</p>
          )}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-2">
        <Badge variant={"outline"}>
          <IconBrandGithub size={16} />
          <span>{extractRepoSlug(d.gitRepoURL)}</span>
        </Badge>
        <p className="text-muted-foreground text-xs uppercase">
          {new Date(d.createdAt).toDateString()}
        </p>
      </CardContent>

      <CardFooter className="justify-between">
        <Link
          to={`/deploy/${d.id}`}
          className={cn(
            buttonVariants({
              variant: "default",
            }),
          )}
        >
          View Deployment
        </Link>
        <BookmarkButton projectId={d.id} initialBookmarked={d.isBookmarked} />
      </CardFooter>
    </Card>
  );
}
