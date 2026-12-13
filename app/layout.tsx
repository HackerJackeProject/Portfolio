import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const title = `${site.name} | Software Developer`;

export const metadata: Metadata = {
  metadataBase: new URL(new URL(siteUrl).origin),
  title: { default: title, template: `%s | ${site.name}` },
  description: `${site.headline}. ${site.intro}`,
  authors: [{ name: site.name }],
  openGraph: { title, description: site.intro, url: siteUrl, siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image", title, description: site.intro },
};
export const viewport: Viewport = { themeColor: "#08090b", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans antialiased">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
