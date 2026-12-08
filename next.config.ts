import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  images: {
    // Product photos are already small WebP files (the admin form also compresses uploads),
    // so we skip Next's image optimizer. This keeps Cloudflare hosting free and simple.
    unoptimized: true,
  },
};

export default nextConfig;

// Lets `next dev` talk to a local D1 database and R2 bucket (via wrangler's emulator).
initOpenNextCloudflareForDev();
