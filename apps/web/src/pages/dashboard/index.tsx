import { ProjectCard } from "@/components/shared/project-card";
import { Button, Input, PhosphorIconsSSR, Loader } from "@quikploy/ui/kumo";
import { useQuery } from "@tanstack/react-query";
import { getProjects } from "./dashboard.action";
import type { ProjectDataType } from "@/types";

export default function Dashboard() {
  const { data, isError, error, isLoading } = useQuery({
    queryKey: ["get-projects"],
    queryFn: getProjects,
    retry: 1,
    staleTime: 2000,
  });

  // console.log(data);

  return (
    <div className="space-y-6">
      <div className="flex w-full items-center gap-2 md:w-2/3 2xl:w-1/2">
        <Input.Input placeholder="Search projects..." className="w-full" />
        <Button.Button
          icon={<PhosphorIconsSSR.MagnifyingGlassIcon size={20} />}
          shape="square"
          aria-label="search-btn"
          className="shrink-0"
        />
        <Button.Button
          icon={<PhosphorIconsSSR.FadersHorizontalIcon size={20} />}
          shape="square"
          aria-label="filter-btn"
          className="shrink-0"
        />
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {isLoading ? (
          <Loader.Loader />
        ) : isError ? (
          <p className="txt-sm">{error?.message}</p>
        ) : (
          data?.map((d: ProjectDataType) => <ProjectCard d={d} key={d.id} />)
        )}
      </div>
    </div>
  );
}
