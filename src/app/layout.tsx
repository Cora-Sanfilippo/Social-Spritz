import type { Metadata } from "next";
import localFont from "next/font/local";
import { Forum, Lato } from "next/font/google";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BookingProvider } from "@/components/BookingModal";
import "./globals.css";

/* Coconat — the brand's heading face (Collletttivo, open license). */
const coconat = localFont({
  src: [
    { path: "../fonts/Coconat-Regular.woff2", weight: "400", style: "normal" },
    { path: "../fonts/Coconat-Demi.woff2", weight: "500", style: "normal" },
    { path: "../fonts/Coconat-Bold.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-display",
  display: "swap",
});

const forum = Forum({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-forum",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Social Spritz — Boutique Social & Content Studio, Atlanta",
    template: "%s — Social Spritz",
  },
  description:
    "A boutique social media and content studio in Atlanta. Social management, content creation, brand strategy, and web design — delivered with care, never one-size-fits-all.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${coconat.variable} ${forum.variable} ${lato.variable}`}>
        <BookingProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </BookingProvider>
      </body>
    </html>
  );
}
