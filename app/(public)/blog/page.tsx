import React from "react"
import type { Metadata } from "next"
import { dehydrate, HydrationBoundary } from "@tanstack/react-query"
import LatestArticles from "../../components/LatestArticlesX"
import createShareMetadata from "@/lib/metadata"
import getServerQueryClient from "@/lib/getQueryClient"
import getPosts from "@/utils/getPosts"
import categories from "@/utils/categories"
import PageData from "@/app/components/PageData"
import { SECTION_PARAM } from "@/lib/tracking"

// Re-render every 5 minutes so new articles reach the server HTML (and crawlers).
export const revalidate = 300

export const metadata: Metadata = createShareMetadata({
  title: "Blog",
  description:
    "Explore the latest articles, insights, and analysis on conference intelligence and industry trends from FOST Media.",
  url: "/blog",
})

const LIMIT = 9

export default async function page() {
  const queryClient = getServerQueryClient()

  // Same key and fetcher as LatestArticlesX (section="blog", page="blog") so
  // the first page of articles is in the server HTML.
  await queryClient.prefetchInfiniteQuery({
    queryKey: ["posts", "blog", LIMIT, []],
    queryFn: ({ pageParam }) =>
      getPosts("blog", LIMIT, pageParam as number, [], false),
    initialPageParam: 1,
  })

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <PageData
        sectionParam={SECTION_PARAM}
        sections={categories.map((c) => c.title)}
      />
      <h1 className="sr-only">FOST Media Blog</h1>
      <LatestArticles section="blog" page="blog" limit={LIMIT} />
    </HydrationBoundary>
  )
}
