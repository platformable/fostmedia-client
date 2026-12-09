// Matomo Tag Manager data layer (`window._mtm`).
//
// Tag Manager decides what gets tracked; the site only supplies page data
// and pushes a few events. Never put personal data (email, name, form
// values) in anything pushed here.

export type FbPageData = {
  /** Strapi category name. */
  fb_section: string
  /** Strapi format name. */
  fb_format: string
  /** City hub name. */
  fb_city: string
  /** Sponsor organisation name. */
  fb_sponsor: string
  /** independent | bylined | ghost-written | thought-leadership */
  fb_placement: string
  /** Strapi documentId (not the slug). */
  fb_piece_id: string
  /** Creator display name. */
  fb_creator: string
}

/** All seven keys, empty. Every push carries all of them so values never
 * leak from one page into the next. */
export const EMPTY_PAGE_DATA: FbPageData = {
  fb_section: "",
  fb_format: "",
  fb_city: "",
  fb_sponsor: "",
  fb_placement: "",
  fb_piece_id: "",
  fb_creator: "",
}

/** id of the JSON element each page renders with its data (see PageData). */
export const PAGE_DATA_ELEMENT_ID = "fb-page-data"

/** Query parameter the /blog category filter keeps in the URL. */
export const SECTION_PARAM = "category"

/** Reads the current page's data from the PageData element. If the page
 * declares a section query parameter (data-section-param) and the URL
 * carries an allowed value (data-sections), that value is fb_section.
 * MatomoTagManager inlines the same logic for the first page load. */
export function readPageData(
  el: HTMLElement | null,
  search: string,
): FbPageData {
  const data = { ...EMPTY_PAGE_DATA }
  if (!el) return data
  try {
    const parsed = JSON.parse(el.textContent || "{}")
    for (const key of Object.keys(data) as (keyof FbPageData)[]) {
      if (typeof parsed?.[key] === "string") data[key] = parsed[key]
    }
    const param = el.dataset.sectionParam
    const allowed: unknown = JSON.parse(el.dataset.sections || "[]")
    const value = param ? new URLSearchParams(search).get(param) : null
    if (value && Array.isArray(allowed) && allowed.includes(value)) {
      data.fb_section = value
    }
  } catch {
    // Malformed data: track the page with what was read so far.
  }
  return data
}

type Piece = {
  documentId?: string
  categories?: { Title?: string }[] | null
  authors?: { Name?: string; Lastname?: string } | null
}

/** Page data for a blog or industry piece. Strapi has no format, city,
 * sponsor or placement fields on pieces yet, so those stay "". */
export function pieceData(piece: Piece | null | undefined): FbPageData {
  const author = piece?.authors
  return {
    ...EMPTY_PAGE_DATA,
    fb_section: piece?.categories?.[0]?.Title ?? "",
    fb_piece_id: piece?.documentId ?? "",
    fb_creator: [author?.Name, author?.Lastname]
      .filter(Boolean)
      .join(" ")
      .trim(),
  }
}

declare global {
  interface Window {
    _mtm?: Record<string, unknown>[]
  }
}

export function mtmPush(data: Record<string, unknown>) {
  if (typeof window === "undefined") return
  window._mtm = window._mtm || []
  window._mtm.push(data)
}
