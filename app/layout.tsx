import type { Metadata } from "next";
import { DM_Sans, Instrument_Sans } from "next/font/google";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { Providers } from "@/components/layout/Providers";
import { PageTransition } from "@/components/layout/PageTransition";
import { StructuredData } from "@/components/seo/StructuredData";
import { buildMetadata } from "@/lib/seo";
import { pageSEO } from "@/data/seo";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = buildMetadata(pageSEO.home);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${dmSans.variable} ${instrumentSans.variable} h-full`}>
      <head>
        <StructuredData includeLocalBusiness />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/logo/tql-family-icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo/tql-family-app-icon.svg" />
      </head>
      <body className="min-h-full flex flex-col font-sans antialiased">
        <Providers>
          <Navigation />
          <PageTransition>{children}</PageTransition>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}