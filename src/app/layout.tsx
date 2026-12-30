import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { WellnessProvider } from "@/lib/store/wellness-store";
import { ToastRegion } from "@/components/ui/Toast";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PsychKeys Wellness Center — Calm Care & Appointment Booking Demo",
  description:
    "Interactive product demo for PsychKeys Wellness Center featuring wellness services, continuous appointment booking, test payment flow, and a demo admin dashboard.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#FAF8F2] text-[#263B32] flex flex-col">
        <WellnessProvider>
          {children}
          <ToastRegion />
        </WellnessProvider>
      </body>
    </html>
  );
}
