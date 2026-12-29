/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
  // SVG drawings go inline, so they can take the theme's colours.
  turbopack: { rules: { "*.svg": { type: "text" } } },
};

if (process.env.NODE_ENV === "development") {
  // Next dev does not resolve directory indexes like the static host does.
  nextConfig.rewrites = async () => [
    { source: "/apps/halo", destination: "/apps/halo/index.html" },
    { source: "/apps/over", destination: "/apps/over/index.html" },
    { source: "/apps/llax", destination: "/apps/llax/index.html" },
  ];
} else {
  nextConfig.output = "export";
}

export default nextConfig;
