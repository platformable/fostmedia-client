import { Suspense } from "react"
import { EMPTY_PAGE_DATA, PAGE_DATA_ELEMENT_ID } from "@/lib/tracking"
import RouteChangeTracker from "./RouteChangeTracker"

// Matomo Tag Manager container. The URL comes from the environment so
// staging and production load different containers; with no URL set
// (e.g. local dev) nothing is loaded and nothing is tracked.
const CONTAINER_URL = process.env.NEXT_PUBLIC_MTM_CONTAINER_URL

// Must be rendered at the end of <body>, after the page content: the
// page's data (<PageData>) has to be pushed before `mtm.Start`, and on the
// first load that data only exists once the page HTML has been parsed.
// A plain inline <script> (not next/script) keeps that order fixed.
export default function MatomoTagManager() {
  if (!CONTAINER_URL) return null

  const snippet = `(function(){
var _mtm = window._mtm = window._mtm || [];
var data = ${JSON.stringify(EMPTY_PAGE_DATA)};
try {
  var el = document.getElementById(${JSON.stringify(PAGE_DATA_ELEMENT_ID)});
  if (el) {
    var p = JSON.parse(el.textContent); for (var k in data) if (typeof p[k] === "string") data[k] = p[k];
    var sp = el.getAttribute("data-section-param"), ok = JSON.parse(el.getAttribute("data-sections") || "[]");
    var v = sp ? new URLSearchParams(location.search).get(sp) : null;
    if (v && ok.indexOf(v) !== -1) data.fb_section = v;
  }
} catch (e) {}
_mtm.push(data);
_mtm.push({'mtm.startTime': (new Date().getTime()), 'event': 'mtm.Start'});
var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
g.async=true; g.src=${JSON.stringify(CONTAINER_URL).replace(/</g, "\\u003c")}; s.parentNode.insertBefore(g,s);
})();`

  return (
    <>
      <script
        id="matomo-tag-manager"
        dangerouslySetInnerHTML={{ __html: snippet }}
      />
      {/* useSearchParams needs a Suspense boundary; it renders nothing. */}
      <Suspense fallback={null}>
        <RouteChangeTracker />
      </Suspense>
    </>
  )
}
