import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata: Metadata = {
  title: "AIKA — Timeless Fashion & Curated Collections",
  description:
    "Discover Aika's curated fashion collections — where timeless elegance meets contemporary design. Handcrafted garments and accessories made with passion and purpose.",
  keywords: [
    "Aika",
    "fashion",
    "designer clothing",
    "luxury fashion",
    "curated collections",
    "handcrafted accessories",
    "elegant dresses",
    "contemporary design",
  ],
  openGraph: {
    title: "AIKA — Timeless Fashion & Curated Collections",
    description:
      "Where timeless elegance meets contemporary design. Discover curated collections crafted with passion, precision, and purpose.",
    type: "website",
    locale: "en_US",
    siteName: "AIKA",
  },
  twitter: {
    card: "summary_large_image",
    title: "AIKA — Timeless Fashion",
    description:
      "Curated fashion collections crafted with passion and purpose.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="beige">
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ThemeToggle />
      </body>
    </html>
  );
}
