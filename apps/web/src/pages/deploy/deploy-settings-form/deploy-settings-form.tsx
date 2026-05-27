import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UpdateCustomDomainForm } from "@/pages/deploy/deploy-settings-form/update-custom-domain";
import { UpdateProjectNameForm } from "@/pages/deploy/deploy-settings-form/update-project-name-form";
import { IconX } from "@tabler/icons-react";

type DeploySettingsFormPropsType = {
  project_name: string;
  currentdomain: string;
  id: string;
  setShowSettings: React.Dispatch<React.SetStateAction<boolean>>;
};

export function DeploySettingsForm({
  currentdomain,
  project_name,
  id,
  setShowSettings,
}: DeploySettingsFormPropsType) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Update Project Settings</CardTitle>
        <CardDescription>
          Here you can update project name and change domain.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <UpdateProjectNameForm id={id} projectName={project_name} />
        <UpdateCustomDomainForm id={id} customdomain={currentdomain} />
      </CardContent>
      <CardFooter>
        <Button
          variant={"destructive"}
          size={"sm"}
          onClick={() => setShowSettings(false)}
        >
          Close Form
          <IconX className="size-5" />
        </Button>
      </CardFooter>
    </Card>
  );
}
