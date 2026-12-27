/** Reads the public address of the site. Without one, it is the address `npm run dev` uses. */
export function readSiteUrl(value: string | undefined): URL {
  const address = value?.trim() || "http://localhost:3000";
  const url = URL.canParse(address) ? new URL(address) : undefined;
  if (!url || !/^https?:$/.test(url.protocol) || url.pathname !== "/") {
    throw new Error(
      `NEXT_PUBLIC_SITE_URL must look like https://example.com, but it is "${address}".`,
    );
  }
  return url;
}

export const siteUrl = readSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);
