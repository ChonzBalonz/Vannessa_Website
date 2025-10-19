import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Bronze Brows & Brazilians - Luxury Beauty Services",
  description: "Premium eyebrow artistry and Brazilian waxing services. Experience luxury beauty treatments in a comfortable, professional environment.",
  keywords: "eyebrow shaping, Brazilian wax, beauty services, luxury spa, eyebrow lamination, waxing",
  authors: [{ name: "Bronze Brows & Brazilians" }],
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} font-inter antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
