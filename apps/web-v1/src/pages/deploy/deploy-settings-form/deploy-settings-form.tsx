import { UpdateCustomDomainForm } from "@/pages/deploy/deploy-settings-form/update-custom-domain";
import { UpdateProjectNameForm } from "@/pages/deploy/deploy-settings-form/update-project-name-form";

type DeploySettingsFormPropsType = {
  project_name: string;
  currentdomain: string;
  id: string;
};

export function DeploySettingsForm({
  currentdomain,
  project_name,
  id,
}: DeploySettingsFormPropsType) {
  return (
    <div className="space-y-6">
      <UpdateProjectNameForm id={id} projectName={project_name} />
      <UpdateCustomDomainForm id={id} customdomain={currentdomain} />
    </div>
  );
}
