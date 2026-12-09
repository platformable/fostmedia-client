import { EMPTY_PAGE_DATA, PAGE_DATA_ELEMENT_ID, type FbPageData } from "@/lib/tracking"

// Publishes this page's Tag Manager data as inert JSON in the HTML.
// MatomoTagManager reads it on the first load (before the container starts)
// and RouteChangeTracker reads it after each client-side navigation.
// Pages without it are tracked with all seven keys empty.
export default function PageData({ data }: { data: Partial<FbPageData> }) {
  const full = { ...EMPTY_PAGE_DATA, ...data }
  return (
    <script
      id={PAGE_DATA_ELEMENT_ID}
      type="application/json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(full).replace(/</g, "\\u003c"),
      }}
    />
  )
}
