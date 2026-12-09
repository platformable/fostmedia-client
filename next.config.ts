import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  // Staging (NEXT_PUBLIC_SITE_ENV=staging) must never be indexed.
  async headers() {
    if (process.env.NEXT_PUBLIC_SITE_ENV !== "staging") return []
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ]
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "dummyimage.com",
      },
      {
        protocol: "https",
        hostname: "datasetstorage.ams3.digitaloceanspaces.com",
      },
      {
        protocol: "https",
        hostname: "assets.website-files.com",
      },
      {
        protocol: "https",
        hostname: "via.placeholder.com",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      { protocol: "https", hostname: "foststorage.s3.de.io.cloud.ovh.net" },
      {
        protocol: "https",
        hostname: "datasetstorage.ams3.digitaloceanspaces.com",
      },
    ],
  },
}

export default nextConfig
