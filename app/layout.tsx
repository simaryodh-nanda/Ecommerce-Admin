import type { Metadata } from "next";
import { Archivo, Instrument_Serif, Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Fallen Saints — Store Admin",
  description: "Store admin for Fallen Saints",
};

export default function RootLayout({ children }: LayoutProps<"/">) {

  return (
    <html lang="en" className={`${manrope.variable} ${archivo.variable} ${serif.variable} h-full`} suppressHydrationWarning>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
