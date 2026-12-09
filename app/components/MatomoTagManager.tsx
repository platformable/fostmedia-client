import Script from "next/script"

// Matomo Tag Manager container. The URL comes from the environment so
// staging and production can load different containers; with no URL set
// (e.g. local dev) nothing is loaded and nothing is tracked.
const CONTAINER_URL = process.env.NEXT_PUBLIC_MTM_CONTAINER_URL

export default function MatomoTagManager() {
  if (!CONTAINER_URL) return null

  return (
    <Script id="matomo-tag-manager" strategy="afterInteractive">
      {`
        var _mtm = window._mtm = window._mtm || [];
        _mtm.push({'mtm.startTime': (new Date().getTime()), 'event': 'mtm.Start'});
        var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
        g.async=true; g.src=${JSON.stringify(CONTAINER_URL)}; s.parentNode.insertBefore(g,s);
      `}
    </Script>
  )
}
