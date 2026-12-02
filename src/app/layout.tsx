import type { Metadata } from "next";
import "@fontsource/manrope/400.css";
import "@fontsource/manrope/500.css";
import "@fontsource/manrope/600.css";
import "@fontsource/manrope/700.css";
import "@fontsource/manrope/800.css";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { StickyMobileBooking } from "@/components/StickyMobileBooking";
import { WhatsAppWidget } from "@/components/WhatsAppWidget";

export const metadata: Metadata = {
  title: {
    default: "Crea Physio | Physiotherapy & Rehabilitation Centre (Demo)",
    template: "%s | Crea Physio",
  },
  description:
    "Move Better. Recover Stronger. Live More Actively. Calm, patient-centric physiotherapy, sports rehabilitation, posture care, and active-ageing mobility support (portfolio demonstration).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-white text-[#263746]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <StickyMobileBooking />
        <WhatsAppWidget />
      </body>
    </html>
  );
}
