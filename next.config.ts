import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets a phone on the same Wi-Fi open the dev server (e.g. http://192.168.0.7:3001).
  // Without this, Next blocks the page's scripts, so menus and buttons wouldn't work.
  allowedDevOrigins: ["192.168.*.*"],
};

export default nextConfig;
