import type { NextConfig } from "next";

// Static showcase site: `next build` writes plain HTML/CSS/JS to `out/`.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Dev only: let any device on the network (phone via LAN IP, tunnels, other hosts) load the dev server.
  // Next rejects a bare "*" / "**"; "**.*" matches every hostname with a dot, which includes all IPs.
  allowedDevOrigins: ["**.*"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
