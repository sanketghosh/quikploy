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
  const response = await fetch(`${API_BASE_URL}/api/v1/deploy/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ deploymentStatus }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    console.error(`Failed to update status to ${deploymentStatus}:`, errorText);
    throw new Error(`Status update failed: ${response.statusText}`);
  }
}
