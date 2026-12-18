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
  weight: ["400", "500", "700"],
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
  title: "schmucks — Your Daily Neighbourhood Café · City Light, Surat",
  description:
    "Matcha, specialty coffee, and savoury snacccs in City Light Town, Surat. Open daily 7:30 AM – 11:30 PM. Come, get schmucked!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${ibmMono.variable}`}>
      <body className="font-sans antialiased bg-white text-[#141514]">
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
