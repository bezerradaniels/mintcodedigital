import type { Metadata, Viewport } from "next";
import { site, getSiteContent } from "@/content/site";
import { SiteBehaviors } from "@/components/SiteBehaviors";
import "../globals.css";

const FONT_URL =
  "https://fonts.googleapis.com/css2?family=TikTok+Sans:opsz,wght@12..36,400..700&display=swap";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: getSiteContent("en").ui.home.seoTitle,
  description: getSiteContent("en").ui.home.seoDescription,
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export default function DefaultRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONT_URL} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM Context" />
        <link rel="alternate" type="text/plain" href="/llms-full.txt" title="LLM Full Documentation" />
      </head>
      <body>
        {children}
        <SiteBehaviors />
      </body>
    </html>
  );
}
