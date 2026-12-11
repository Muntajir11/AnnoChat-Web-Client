import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { config } from "./lib/config";
import "./globals.css";

const description = "Talk to a random stranger by text or video. No account, no chat history.";

export const metadata: Metadata = {
  metadataBase: new URL(config.siteUrl),
  title: { default: "AnnoChat: anonymous chat with strangers", template: "%s · AnnoChat" },
  description,
  icons: { icon: "/logo.ico", apple: "/logo.png" },
  openGraph: {
    type: "website",
    siteName: "AnnoChat",
    title: "AnnoChat: anonymous chat with strangers",
    description,
    images: [{ url: "/logo.png", width: 512, height: 512, alt: "AnnoChat" }],
  },
  twitter: { card: "summary", title: "AnnoChat", description },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "AnnoChat" },
  other: { "mobile-web-app-capable": "yes" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0a0a",
};

const GA_ID = "G-CJ7DWMJE2H";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-neutral-950">
      <body className={`${GeistSans.variable} ${GeistMono.variable} font-sans antialiased`}>
        {children}
        {config.enableAnalytics && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="ga-init" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
