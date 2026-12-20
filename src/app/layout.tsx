import type { Metadata } from "next";
import { JetBrains_Mono, Silkscreen } from "next/font/google";
import { portfolio } from "@/data/portfolio";
import "./globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const silkscreen = Silkscreen({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-silkscreen",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://rajeshydv07.vercel.app"),
  title: `${portfolio.shortName} — ${portfolio.tagline}`,
  description: portfolio.about.intro,
  openGraph: {
    title: `${portfolio.shortName} — ${portfolio.tagline}`,
    description: portfolio.about.intro,
    url: "https://rajeshydv07.vercel.app",
    siteName: portfolio.shortName,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolio.shortName} — ${portfolio.tagline}`,
    description: portfolio.about.intro,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jetbrainsMono.variable} ${silkscreen.variable} dark`}
    >
      <body className="min-h-screen bg-[#0b0b0c] text-[#f4f4f5] font-mono antialiased">
        {children}
      </body>
    </html>
  );
}
