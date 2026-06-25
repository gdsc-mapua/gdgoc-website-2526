import type { Metadata } from "next";
import { Geist, Geist_Mono, Albert_Sans, Delicious_Handrawn } from "next/font/google";
import Chatbot from "@/components/Chatbot";
import "./globals.css";
import { ReactNode } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const albertSans = Albert_Sans({
  variable: "--font-albert-sans",
  subsets: ["latin"],
});

const deliciousHandrawn = Delicious_Handrawn({
  weight: "400",
  variable: "--font-delicious-handrawn",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "GDGoC Mapua University",
  description: "Google Developers Group on Campus Mapua University",
  keywords: ["GDGoC", "Mapua University", "Google Developers Group", "Tech", "Community"],
  openGraph: {
    title: "GDGoC Mapua University",
    description: "Google Developers Group on Campus Mapua University",
    url: "https://gdgoc-mapua.com", // Replace with actual URL if known
    siteName: "GDGoC Mapua",
    images: [
      {
        url: "/shop.svg", // Using an existing image as placeholder
        width: 1200,
        height: 630,
        alt: "GDGoC Mapua University Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GDGoC Mapua University",
    description: "Google Developers Group on Campus Mapua University",
    images: ["/shop.svg"], // Using an existing image as placeholder
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${albertSans.variable} ${deliciousHandrawn.variable} antialiased pt-32`}
      >
        {children}
        <Chatbot />
      </body>
    </html>
  );
}