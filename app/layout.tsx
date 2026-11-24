import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Polyflow — Speech AI evaluation for Haitian Creole",
    template: "%s · Polyflow",
  },
  description:
    "Polyflow independently measures how well speech AI works in Haitian Creole, on held-out data from native speakers.",
  openGraph: {
    title: "Polyflow — Speech AI evaluation for Haitian Creole",
    description:
      "Polyflow independently measures how well speech AI works in Haitian Creole, on held-out data from native speakers.",
    url: siteUrl,
    siteName: "Polyflow",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Polyflow — Speech AI evaluation for Haitian Creole",
    description:
      "Polyflow independently measures how well speech AI works in Haitian Creole, on held-out data from native speakers.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-background font-sans text-ink antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
