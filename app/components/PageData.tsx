import { EMPTY_PAGE_DATA, PAGE_DATA_ELEMENT_ID, type FbPageData } from "@/lib/tracking"

// Publishes this page's Tag Manager data as inert JSON in the HTML.
// MatomoTagManager reads it on the first load (before the container starts)
// and RouteChangeTracker reads it after each client-side navigation.
// Pages without it are tracked with all seven keys empty.
//
// `sectionParam` + `sections`: take fb_section from that query parameter
// when it holds one of `sections` (the /blog category filter). Read in the
// browser, so the page itself can stay static.
export default function PageData({
  data = {},
  sectionParam,
  sections,
}: {
  data?: Partial<FbPageData>
  sectionParam?: string
  sections?: string[]
}) {
  const full = { ...EMPTY_PAGE_DATA, ...data }
  return (
    <script
      id={PAGE_DATA_ELEMENT_ID}
      type="application/json"
      data-section-param={sectionParam}
      data-sections={sections ? JSON.stringify(sections) : undefined}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(full).replace(/</g, "\\u003c"),
      }}
    />
  )
}
