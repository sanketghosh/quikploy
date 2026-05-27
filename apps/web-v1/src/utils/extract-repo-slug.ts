export function extractRepoSlug(repoUrl: string): string | null {
  try {
    const parsed = new URL(repoUrl);
    const parts = parsed.pathname.split("/").filter(Boolean);

    if (parts.length < 2) return null;

    const owner = parts[0];
    const repo = parts[1]?.replace(/\.git$/, "");

    return `${owner}/${repo}`;
  } catch {
    return null;
  }
}
