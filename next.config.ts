import type { NextConfig } from "next";

// Optional, development-only setting. Do not set this in production.
// Example: ALLOWED_DEV_ORIGINS=my-preview-host.example.com
const allowedDevOrigins = (process.env.ALLOWED_DEV_ORIGINS ?? "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

const nextConfig: NextConfig = {
  poweredByHeader: false,
  allowedDevOrigins,
  // Hide the floating Next.js "N" badge while running `npm run dev`.
  devIndicators: false,
  // Keep the project folder clean: do not auto-generate AGENTS.md files.
  agentRules: false,
  async headers() {
    return [
      {
        // Small, safe security headers for every route.
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), payment=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
