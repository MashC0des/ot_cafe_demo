import type { Metadata } from "next";
import { DynaPuff, Fredoka, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { LenisProvider } from "@/components/LenisProvider";
import { CartProvider } from "@/context/CartContext";
import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import { Footer } from "@/components/Footer";

const dynaPuff = DynaPuff({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-dynapuff",
  display: "swap",
});

const fredoka = Fredoka({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fredoka",
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SCHMUCKS — Your Daily Neighbourhood Café · City Light, Surat",
  description:
    "Matcha, specialty coffee, and savoury snacccs in City Light Town, Surat. Open daily 7:30 AM – 11:30 PM. Come, get schmucked!",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dynaPuff.variable} ${fredoka.variable} ${ibmMono.variable}`}
    >
      <body className="font-sans antialiased bg-[#FAF5EB] text-[#14231B]">
        <CartProvider>
          {/* Rendered at root outside template.tsx so initial SSR HTML paints solid #173F2D with zero flash */}
          <Preloader />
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
