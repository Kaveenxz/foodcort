// app/layout.tsx
import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The FoodCort Colombo | Italian Fine Dining in the Heart of Colombo",
  description:
    "Experience authentic Italian fine dining at The FoodCort Colombo. Timeless cuisine, handcrafted flavors, and unforgettable evenings in Colombo's most iconic dining destination.",
  keywords: [
    "Italian restaurant Colombo",
    "fine dining Colombo",
    "The FoodCort Colombo",
    "luxury dining Sri Lanka",
    "Italian cuisine Colombo",
    "private dining Colombo",
  ],
  openGraph: {
    title: "The FoodCort Colombo | Italian Fine Dining",
    description:
      "Experience timeless Italian cuisine in the heart of Colombo. Reserve your table today.",
    type: "website",
    locale: "en_LK",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${playfair.variable} ${dmSans.variable} font-sans bg-[#0d0d0d] text-[#f5f0e8] antialiased`}
      >
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}