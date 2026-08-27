import type { Metadata } from "next";
import { Archivo, Source_Serif_4, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
  weight: ["400", "600"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Crate to Kitchen · The Vadodara Model (Interactive B2B Prototype)",
  description:
    "A high-fidelity interactive prototype for fresh produce distribution in Vadodara's commercial kitchens — Sayajipura Mandi, Padra Farmgate, Catch-Weight Verification & Working Capital Engine.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${archivo.variable} ${sourceSerif.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen bg-ground text-ink antialiased selection:bg-brand-100 selection:text-brand-800">
        {children}
      </body>
    </html>
  );
}
