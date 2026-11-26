import type { Metadata, Viewport } from "next";
import { Inter, Barlow_Condensed } from "next/font/google";
import { Footer, Header, JsonLd } from "@/components/ui";
import { META_DESCRIPTION, NAME, SITE_URL, TAGLINE } from "@/lib/site";
import { orgLd } from "@/lib/schema";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["800"], style: ["italic"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${NAME}: Boxing Training App That Counts Punches`, template: `%s` },
  description: META_DESCRIPTION,
  applicationName: NAME,
  appleWebApp: { title: NAME },
  itunes: { appId: "6838697548" },
  alternates: { canonical: "/" },
  openGraph: { siteName: NAME, type: "website", title: `${NAME}: ${TAGLINE}`, description: META_DESCRIPTION, images: [{ url: "/og.jpg", width: 1200, height: 630 }] },
  twitter: { card: "summary_large_image", title: `${NAME}: ${TAGLINE}`, description: META_DESCRIPTION, images: ["/og.jpg"] },
  robots: { index: true, follow: true, "max-image-preview": "large" },
};

export const viewport: Viewport = { themeColor: "#000000", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${display.variable}`}>
      <head>
        <link rel="alternate" type="text/plain" href="/llms.txt" title="LLM summary" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <JsonLd data={orgLd} />
      </body>
    </html>
  );
}
