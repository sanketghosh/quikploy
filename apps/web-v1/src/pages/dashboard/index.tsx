// packages
import { useState } from "react";
import type { ProjectDataType } from "@/types";
import { useQuery } from "@tanstack/react-query";

// components
import { ProjectCard } from "@/components/shared/project-card";

// local modules
import { useFormattedProjectData } from "@/pages/dashboard/use-formatted-project-data";
import { getProjects } from "@/pages/dashboard/dashboard.action";
import { Button, Input, PhosphorIconsSSR, Loader } from "@quikploy/ui/kumo";

type SortType = "latest" | "oldest";

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);

  const [sortBy, setSortBy] = useState<SortType>("latest");

  const { data, isError, error, isLoading } = useQuery<ProjectDataType[]>({
    queryKey: ["get-projects"],
    queryFn: getProjects,
    retry: 1,
    staleTime: 2000,
  });

  const { filteredProjects } = useFormattedProjectData({
    data,
    search,
    showBookmarksOnly,
    sortBy,
  });

  return (
    <div className="space-y-6">
      <div className="flex w-full items-center gap-2 md:w-2/3 2xl:w-1/2">
        <Input.Input
          placeholder="Search projects..."
          className="w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Button.Button
          onClick={() => setShowBookmarksOnly((prev) => !prev)}
          icon={
            <PhosphorIconsSSR.BookmarksIcon
              size={20}
              weight={showBookmarksOnly ? "fill" : "regular"}
            />
          }
          shape="square"
          aria-label="bookmark-filter-btn"
          className="shrink-0"
          variant={showBookmarksOnly ? "destructive" : "secondary"}
        />

        <Button.Button
          onClick={() =>
            setSortBy((prev) => (prev === "latest" ? "oldest" : "latest"))
          }
          icon={<PhosphorIconsSSR.ArrowsDownUpIcon size={20} />}
          shape="square"
          aria-label="sort-project-btn"
          className="shrink-0"
          variant="secondary"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {isLoading ? (
          <Loader.Loader />
        ) : isError ? (
          <p className="txt-sm">{error?.message}</p>
        ) : filteredProjects.length === 0 ? (
          <p className="text-kumo-default/60 text-sm">No projects found.</p>
        ) : (
          filteredProjects.map((d: ProjectDataType) => (
            <ProjectCard d={d} key={d.id} />
          ))
        )}
      </div>
    </div>
  );
}
