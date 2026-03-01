import { DeployedURLCard } from "@/pages/deploy/components/deploy-url-card";
import { DeployForm } from "@/pages/deploy/components/deploy-form";

export default function Deploy() {
  return (
    <div className="flex w-full flex-col gap-4 lg:flex-row">
      <div className="w-full space-y-4 lg:w-1/3 xl:w-1/3">
        <DeployForm />
        <DeployedURLCard />
      </div>
      <div>
        <h2>Logs goes here</h2>
      </div>
    </div>
  );
}
