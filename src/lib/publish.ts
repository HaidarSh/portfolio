import { after } from "next/server";
import { revalidatePath } from "next/cache";

/**
 * Call after any change to public content. Refreshes the Vercel cache and asks
 * GitHub Actions to rebuild the static site on GitHub Pages.
 *
 * Needs on Vercel:
 *   GITHUB_REPO            e.g. "HaidarSh/portfolio"
 *   GITHUB_DISPATCH_TOKEN  fine-grained token with "Contents: read and write" on that repo
 * Without them, only the Vercel cache is refreshed.
 */
export function contentChanged(...paths: string[]) {
  for (const path of new Set(["/", ...paths])) {
    revalidatePath(path);
  }

  const repo = process.env.GITHUB_REPO;
  const token = process.env.GITHUB_DISPATCH_TOKEN;
  if (!repo || !token) return;

  after(async () => {
    try {
      const response = await fetch(`https://api.github.com/repos/${repo}/dispatches`, {
        method: "POST",
        headers: {
          Accept: "application/vnd.github+json",
          Authorization: `Bearer ${token}`,
          "X-GitHub-Api-Version": "2022-11-28",
        },
        body: JSON.stringify({ event_type: "content-updated" }),
      });
      if (!response.ok) {
        console.error("GitHub Pages rebuild request failed", response.status, await response.text());
      }
    } catch (error) {
      console.error("GitHub Pages rebuild request failed", error);
    }
  });
}
