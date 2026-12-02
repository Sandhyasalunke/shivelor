import type { Metadata, Viewport } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { settings } from "@content/site-settings";
import { SetupChecklist } from "@/components/SetupChecklist";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

// Fonts are downloaded at build time and served from your own site (fast, private).
const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});
const sans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: settings.brand.seoTitle, template: `%s — ${settings.brand.name}` },
  description: settings.brand.seoDescription,
  applicationName: settings.brand.name,
  openGraph: {
    type: "website",
    siteName: settings.brand.name,
    title: settings.brand.seoTitle,
    description: settings.brand.seoDescription,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f3f8",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        {process.env.NODE_ENV === "development" && <SetupChecklist />}
      </body>
    </html>
  );
}
