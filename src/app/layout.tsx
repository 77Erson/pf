import type { Metadata, Viewport } from "next";
import { Mukta, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { GoogleAnalytics, GoogleTagManager, GTMNoScript } from "@/components/analytics/google-analytics";
import { FacebookPixel, MicrosoftClarity } from "@/components/analytics/tracking-pixels";
import { StructuredData } from "@/components/seo/structured-data";
import "./globals.css";

const mukta = Mukta({
  subsets: ["latin", "devanagari"],
  weight: ["400", "500", "700"],
  variable: "--font-mukta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

// Viewport configuration
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F3EEE4" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0F12" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://www.erson.studio"),
  title: {
    default: "erson.studio | Personal-Brand Partner for Coaches & Experts",
    template: "%s | erson.studio",
  },
  description:
    "Strategy, content calendar, hooks and scripts, directed shoots, editing and posting for coaches, consultants and experts. You show up on camera twice a month; we run your personal brand.",
  keywords: [
    "personal brand agency for coaches",
    "content strategist for coaches",
    "personal brand content strategy",
    "coach content marketing",
    "content agency for consultants",
    "Instagram content for coaches",
    "LinkedIn personal brand",
    "short-form video strategy",
    "brand content strategist",
    "erson.studio",
    "Erson",
  ],
  authors: [{ name: "Erson", url: "https://www.erson.studio" }],
  creator: "Erson",
  publisher: "Erson",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  category: "Video Production",
  classification: "Agency",
  referrer: "origin-when-cross-origin",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.erson.studio",
    siteName: "Erson Studio",
    title: "erson.studio | Personal-Brand Partner for Coaches & Experts",
    description:
      "Strategy, content calendar, hooks and scripts, directed shoots, editing and posting for coaches, consultants and experts. You show up on camera twice a month; we run your personal brand.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "erson.studio, personal-brand partner for coaches and experts",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "erson.studio | Personal-Brand Partner for Coaches & Experts",
    description:
      "Strategy, content calendar, hooks and scripts, directed shoots, editing and posting for coaches, consultants and experts. You show up on camera twice a month; we run your personal brand.",
    images: ["/og-image.png"],
    creator: "@ersoneditz",
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.erson.studio",
  },
  verification: {
    google: "7-gSlNhswYG3pHYbG_SG0svt1I10snAK86pF6K-8Zyw",
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "Erson",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID || "";
  const gtmId = process.env.NEXT_PUBLIC_GTM_CONTAINER_ID || "";
  const fbPixelId = process.env.NEXT_PUBLIC_FB_PIXEL_ID || "";
  const clarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID || "";

  return (
    <html lang="en" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        {/* Preconnect to external domains for performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" />

        {/* Favicon and App Icons */}
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="icon" href="/favicon.png" sizes="32x32" type="image/png" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" sizes="180x180" />
        <link rel="manifest" href="/manifest.json" />

        {/* DNS Prefetch for external resources */}
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://connect.facebook.net" />

        {/* Structured Data for SEO */}
        <StructuredData />

        {/* Analytics Scripts */}
        {gaId && <GoogleAnalytics measurementId={gaId} />}
        {gtmId && <GoogleTagManager containerId={gtmId} />}
        {fbPixelId && <FacebookPixel pixelId={fbPixelId} />}
        {clarityId && <MicrosoftClarity projectId={clarityId} />}
      </head>
      <body
        className={`${mukta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} font-sans`}
      >
        {/* GTM NoScript fallback */}
        {gtmId && <GTMNoScript containerId={gtmId} />}

        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
