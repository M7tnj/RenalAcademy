/** Base path support for GitHub Pages project sites.
 *  The Node deployment leaves this empty (site at the domain root); the static
 *  Pages build sets NEXT_PUBLIC_BASE_PATH to "/<repo-name>" so that assets and
 *  images resolve under the repository sub-path. */

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export function withBase(path: string): string {
  if (!path.startsWith("/")) return `${BASE_PATH}/${path}`;
  return `${BASE_PATH}${path}`;
}
