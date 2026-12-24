import React from "react"
import type { Metadata } from "next"
import { getPages } from "@/utils/getPages"
import createShareMetadata from "@/lib/metadata"

// Re-fetch from the CMS at most every 5 minutes, so edits appear without a deploy.
export const revalidate = 300

export const metadata: Metadata = createShareMetadata({
  title: "Privacy Policy",
  description: "How FOST Media collects, uses and protects your personal data.",
  url: "/privacy-policy",
})

export default async function page() {
  const data = await getPages("privacy-policy")

  return (
    <section className="">
      <div className="container-page pt-block pb-section">
        <div
          dangerouslySetInnerHTML={{ __html: data.Content }}
          id="post-content"
          className="mt-block article"
        />
      </div>
    </section>
  )
}
