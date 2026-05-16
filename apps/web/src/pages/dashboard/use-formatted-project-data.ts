import type { ProjectDataType } from "@/types";
import { useMemo } from "react";

type FormattedProjectDataProps = {
  data: ProjectDataType[] | undefined;
  search: string;
  showBookmarksOnly: boolean;
  sortBy: "latest" | "oldest";
};

export const useFormattedProjectData = ({
  data,
  search,
  showBookmarksOnly,
  sortBy,
}: FormattedProjectDataProps) => {
  const filteredProjects = useMemo(() => {
    if (!data) return [];

    let projects = [...data];

    // search filter
    if (search.trim()) {
      projects = projects.filter((project) =>
        project.projectName.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // bookmark filter
    if (showBookmarksOnly) {
      projects = projects.filter((project) => project.isBookmarked);
    }

    // sort
    projects.sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      return sortBy === "latest" ? dateB - dateA : dateA - dateB;
    });

    return projects;
  }, [data, search, showBookmarksOnly, sortBy]);

  return { filteredProjects };
};
