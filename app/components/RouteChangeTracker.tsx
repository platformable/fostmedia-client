"use client"
import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import {
  EMPTY_PAGE_DATA,
  PAGE_DATA_ELEMENT_ID,
  mtmPush,
  type FbPageData,
} from "@/lib/tracking"

function readPageData(): FbPageData {
  const data = { ...EMPTY_PAGE_DATA }
  const el = document.getElementById(PAGE_DATA_ELEMENT_ID)
  if (!el?.textContent) return data
  try {
    const parsed = JSON.parse(el.textContent)
    for (const key of Object.keys(data) as (keyof FbPageData)[]) {
      if (typeof parsed?.[key] === "string") data[key] = parsed[key]
    }
  } catch {
    // Malformed data: track the page with empty values.
  }
  return data
}

// Tag Manager only counts a page view on a full page load. Client-side
// navigations push `fb_page_view` with the new page's data instead.
// Nothing is pushed on the first load: the container counts that one.
export default function RouteChangeTracker() {
  const pathname = usePathname()
  const lastPath = useRef<string | null>(null)

  useEffect(() => {
    if (lastPath.current === null) {
      lastPath.current = pathname
      return
    }
    if (lastPath.current === pathname) return
    lastPath.current = pathname

    // Wait a frame plus a tick so the new page is in the DOM and Next has
    // set its <title> before Tag Manager reads them.
    let timer: ReturnType<typeof setTimeout> | undefined
    const frame = requestAnimationFrame(() => {
      timer = setTimeout(() => {
        mtmPush({ event: "fb_page_view", ...readPageData() })
      }, 0)
    })
    return () => {
      cancelAnimationFrame(frame)
      if (timer) clearTimeout(timer)
    }
  }, [pathname])

  return null
}
