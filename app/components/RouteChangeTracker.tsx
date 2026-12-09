"use client"
import { useEffect, useRef } from "react"
import { usePathname, useSearchParams } from "next/navigation"
import { PAGE_DATA_ELEMENT_ID, mtmPush, readPageData } from "@/lib/tracking"

// Tag Manager only counts a page view on a full page load. Client-side
// navigations, including query changes such as the /blog category filter,
// push `fb_page_view` with the new page's data instead.
// Nothing is pushed on the first load: the container counts that one.
export default function RouteChangeTracker() {
  const pathname = usePathname()
  const search = useSearchParams().toString()
  const url = search ? `${pathname}?${search}` : pathname
  const lastUrl = useRef<string | null>(null)

  useEffect(() => {
    if (lastUrl.current === null) {
      lastUrl.current = url
      return
    }
    if (lastUrl.current === url) return
    lastUrl.current = url

    // Wait a frame plus a tick so the new page is in the DOM and Next has
    // set its <title> before Tag Manager reads them.
    let timer: ReturnType<typeof setTimeout> | undefined
    const frame = requestAnimationFrame(() => {
      timer = setTimeout(() => {
        mtmPush({
          event: "fb_page_view",
          ...readPageData(
            document.getElementById(PAGE_DATA_ELEMENT_ID),
            window.location.search,
          ),
        })
      }, 0)
    })
    return () => {
      cancelAnimationFrame(frame)
      if (timer) clearTimeout(timer)
    }
  }, [url])

  return null
}
