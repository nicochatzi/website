import siteConfig from "../data/siteConfig.ts";

/** GitHub Pages also serves /about as /about.html, and / as /index.html. */
export const publicPath = (asPath: string) =>
  asPath.split(/[?#]/)[0].replace(/(\/index)?\.html$/, "") || "/";

/** Search and link preview tags. Previews need absolute URLs. */
export function metaTags({
  title,
  path,
  description = siteConfig.siteDescription,
  image = siteConfig.siteThumbnail,
  type = "website",
}: {
  title: string;
  path: string;
  description?: string;
  image?: string;
  type?: "website" | "article";
}) {
  const { siteName, siteUrl, siteDescription, siteThumbnail } = siteConfig;
  const imageUrl = siteUrl + image;
  const alt =
    image === siteThumbnail ? `${siteName}. ${siteDescription}` : title;
  return [
    { name: "description", content: description },
    { property: "og:type", content: type },
    { property: "og:site_name", content: siteName },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: siteUrl + path },
    { property: "og:image", content: imageUrl },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: alt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: imageUrl },
    { name: "twitter:image:alt", content: alt },
  ];
}
