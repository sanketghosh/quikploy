export function stripProtocol(url: string): string {
  try {
    const parsed = new URL(url);

    const path = parsed.pathname === "/" ? "" : parsed.pathname;

    return `${parsed.host}${path}`;
  } catch {
    return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
  }
}
