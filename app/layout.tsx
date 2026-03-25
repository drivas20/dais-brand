import type { Metadata } from "next";
import { Barlow, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Dais Brand Guide",
  description: "Brand identity system for Dais AI — internal conceptual reference.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${barlow.variable} ${instrumentSerif.variable} ${inter.variable} bg-off-black text-soft-white antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
