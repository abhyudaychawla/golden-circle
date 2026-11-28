import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "The Golden Circle | El Dorado Trading System & The Parlay Chapel",
  description:
    "Two models, one standard: the El Dorado mean reversion futures system (9 years of data, 87.6% TP rate when aligned) and The Parlay Chapel sports betting record, tracked against the closing line.",
  keywords: [
    "mean reversion trading",
    "NQ futures",
    "gold futures",
    "trading system",
    "TCM mean reversion",
    "The Golden Circle",
    "El Dorado",
    "sports betting picks",
    "parlays",
    "The Parlay Chapel",
  ],
  openGraph: {
    title: "The Golden Circle | El Dorado & The Parlay Chapel",
    description:
      "A futures trading system backed by 9 years of data, and a sports betting record tracked against the closing line.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "The Golden Circle | El Dorado & The Parlay Chapel",
    description:
      "A futures trading system backed by 9 years of data, and a sports betting record tracked against the closing line.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Load fonts in the browser — avoids build-time network dependency */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500;1,600;1,700&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
