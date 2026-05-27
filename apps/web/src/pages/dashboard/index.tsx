// packages
import { useState } from "react";
import type { ProjectDataType } from "@/types";
import { useQuery } from "@tanstack/react-query";

// components

// local modules
import { useFormattedProjectData } from "@/pages/dashboard/use-formatted-project-data";
import { getProjects } from "@/pages/dashboard/dashboard.action";
import {
  IconArrowsUpDown,
  IconBookmark,
  IconLoader4,
} from "@tabler/icons-react";
import { cn } from "@/utils/cn";
import { ProjectCard } from "@/components/shared/project-card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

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
        <Input
          placeholder="Search projects..."
          className="w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Button
          onClick={() => setShowBookmarksOnly((prev) => !prev)}
          aria-label="bookmark-filter-btn"
          variant={showBookmarksOnly ? "secondary" : "default"}
          size={"icon"}
        >
          <IconBookmark className="size-5" />
        </Button>

        <Button
          onClick={() =>
            setSortBy((prev) => (prev === "latest" ? "oldest" : "latest"))
          }
          aria-label="sort-project-btn"
          size={"icon"}
        >
          <IconArrowsUpDown className="size-5" />
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {isLoading ? (
          <IconLoader4 size={20} className="animate-spin" />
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
