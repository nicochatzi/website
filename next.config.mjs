/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: { unoptimized: true },
};

if (process.env.NODE_ENV === "development") {
  // Next dev does not resolve directory indexes like the static host does.
  nextConfig.rewrites = async () => [
    { source: "/apps/halo", destination: "/apps/halo/index.html" },
  ];
} else {
  nextConfig.output = "export";
}

export default nextConfig;
