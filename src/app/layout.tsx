import type { Metadata } from "next";
import { DM_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-sans",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "OddThree Coffee Club — Vesu, Surat",
  description:
    "Specialty coffees, house-brewed kombucha, and a 100% vegetarian kitchen on the 3rd floor of IWC, Vesu.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${ibmMono.variable}`}>
      <body className="font-sans antialiased bg-white text-[#111111]">
        <CartProvider>
          <LenisProvider>
            <Navbar />
            <CartDrawer />
            {children}
            <Footer />
          </LenisProvider>
        </CartProvider>
      </body>
    </html>
  );
}
