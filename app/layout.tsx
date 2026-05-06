import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Clínica Veterinaria Animal Care | Chicureo, Colina",
  description:
    "Hospital veterinario abierto 24 horas en Chicureo, Colina. Urgencias, hospitalización, oftalmología y más. +56 9 4093 1564.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${fraunces.variable} ${inter.variable} font-body antialiased bg-bg text-fg`}>
        {children}
      </body>
    </html>
  );
}
