import type { Metadata } from "next";
import { Manrope, Lato } from "next/font/google";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { BookingProvider } from "@/components/BookingModal";
import "./globals.css";

/* One simple, linear sans covers both headline display and tracked UI caps
   (nav, buttons, labels) — replaces Coconat + Forum, which read as
   decorative/hard-to-read at UI sizes. Body copy stays on Lato. */
const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-display",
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
      <body className={`${manrope.variable} ${lato.variable}`}>
        <BookingProvider>
          <Nav />
          <main>{children}</main>
          <Footer />
        </BookingProvider>
      </body>
    </html>
  );
}
