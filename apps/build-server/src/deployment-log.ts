const API_BASE_URL = "http://localhost:3001";

export async function pushDeploymentLog(deploymentId: string, log: string) {
  try {
    const response = await fetch(`${API_BASE_URL}/api/v1/deploy/${deploymentId}/logs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ log }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Failed to push log:`, errorText);
    }
  } catch (error) {
    console.error("Error pushing log:", error);
  }
}
