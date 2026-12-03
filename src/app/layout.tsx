import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "The Fitness Castle | Gym in Thana Rd, Tarakeswar",
  description:
    "Strength racks, turf & heavy bag conditioning and guided transformation coaching at The Fitness Castle, Thana Rd, Tarakeswar. Book your free trial on WhatsApp.",
};

export const viewport: Viewport = {
  themeColor: "#0A0B0D",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${barlow.variable} ${jakarta.variable} antialiased`}>
      <body className="min-h-dvh bg-canvas font-sans text-ink">{children}</body>
    </html>
  );
}
