type DeploymentStatus = "QUEUE" | "PROGRESS" | "READY" | "FAIL";

type DeploymentStatusUpdateProps = {
  deploymentId: string;
  deploymentStatus: DeploymentStatus;
};

const API_BASE_URL = "http://localhost:3001";

export async function deploymentStatusUpdate({
  deploymentId: id,
  deploymentStatus,
}: DeploymentStatusUpdateProps) {
  await fetch(`${API_BASE_URL}/deploy/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ deploymentStatus }),
  });
}
