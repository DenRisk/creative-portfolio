/**
 * Prefixes a root-relative URL with the path the site is served under.
 * next/link adds it on its own; plain <a> tags and image sources need this.
 */
export const withBasePath = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`
