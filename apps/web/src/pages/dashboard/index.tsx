import { ProjectCard } from "@/components/shared/project-card";
import { project_data, type ProjectDataType } from "@/data/project-data";
import { Button, Input, PhosphorIconsSSR } from "@quikploy/ui/kumo";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex w-full items-center gap-2 md:w-1/2 2xl:w-1/3">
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
        {project_data.map((d: ProjectDataType) => (
          <ProjectCard d={d} key={d.appURL} />
        ))}
      </div>
    </div>
  );
}
