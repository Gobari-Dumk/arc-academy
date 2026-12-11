import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "ARC — The science of becoming",
  description:
    "A comprehensive education in facial aesthetics, physique development, nutrition, grooming and the science of physical self-improvement.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${inter.variable} ${GeistMono.variable}`}>
      <body className="bg-ivory font-sans text-obsidian antialiased">{children}</body>
    </html>
  );
}
