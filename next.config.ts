import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  turbopack: {
    root: import.meta.dirname,
  },
  async redirects() {
    return [
      { source: "/websites", destination: "/services", permanent: true },
      { source: "/solutions", destination: "/services", permanent: true },
      { source: "/apps", destination: "/services", permanent: true },
      { source: "/it-support", destination: "/services", permanent: true },
      { source: "/learning", destination: "/services", permanent: true },
      { source: "/web-design", destination: "/services", permanent: true },
      { source: "/hosting", destination: "/services", permanent: true },
      { source: "/pricing", destination: "/contact", permanent: true },
      { source: "/packages", destination: "/contact", permanent: true },
      { source: "/business", destination: "/contact", permanent: true },
      { source: "/branding", destination: "/", permanent: true },
      { source: "/community", destination: "/", permanent: true },
      { source: "/vision", destination: "/about", permanent: true },
      { source: "/brand", destination: "/", permanent: true },
      { source: "/work", destination: "/", permanent: true },
      { source: "/work/:slug", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
