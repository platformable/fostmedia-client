import type { Metadata } from "next"
import LayoutShell from "./components/LayoutShell"
import Providers from "./providers"
import MatomoTagManager from "./components/MatomoTagManager"
import "./globals.css"
import JsonLd from "./components/JsonLd"
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_TITLE,
  DEFAULT_DESCRIPTION,
  DEFAULT_OG_IMAGE,
  IS_STAGING,
} from "@/lib/site"
import { organizationJsonLd, websiteJsonLd } from "@/lib/structuredData"

// Site-wide fallback metadata. Any route without its own `generateMetadata`/
// `metadata` export inherits this, so every shared page always shows a
// social media card (Open Graph + Twitter Card) instead of none.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  // Staging must never be indexed. Set NEXT_PUBLIC_SITE_ENV=staging there.
  ...(IS_STAGING && { robots: { index: false, follow: false } }),
  openGraph: {
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    type: "website",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 627,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        {/* Apply saved (or OS) theme before first paint to avoid a flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark")t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-screen flex flex-col ">
        <JsonLd data={[organizationJsonLd, websiteJsonLd]} />
        <Providers>
          <LayoutShell>{children}</LayoutShell>
        </Providers>

        <MatomoTagManager />
      </body>
    </html>
  )
}
