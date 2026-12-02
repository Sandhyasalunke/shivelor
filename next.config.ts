import type { NextConfig } from "next";

/**
 * Shivelor is exported as a fully static website (plain HTML/CSS/JS files
 * in the `out/` folder) so it can be hosted anywhere — no server needed.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true, // pages become folders: /contact/index.html — works on every host
  images: { unoptimized: true },
  reactStrictMode: true,
  devIndicators: { position: "bottom-right" },
};

export default nextConfig;
