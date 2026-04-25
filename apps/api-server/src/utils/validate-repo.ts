import { exec } from "node:child_process";
import { promisify } from "node:util";

const execAsync = promisify(exec);

export async function validateRepository(repoUrl: string): Promise<boolean> {
  try {
    const url = new URL(repoUrl);

    // block dangerous hosts
    const blockedHosts = ["localhost", "127.0.0.1", "0.0.0.0"];
    if (blockedHosts.includes(url.hostname)) return false;

    // check if repo is publicly reachable
    await execAsync(`git ls-remote ${repoUrl}`, {
      timeout: 10000,
    });

    return true;
  } catch {
    return false;
  }
}
