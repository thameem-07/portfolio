import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Mohamed Thameem — Software Development · Product Building · Experimentation",
  description:
    "Editorial developer portfolio of Mohamed Thameem, B.Tech Information Technology student. I build to understand. I experiment to learn. I break things to see why. Then I build them better.",
  keywords: [
    "Mohamed Thameem",
    "Software Developer",
    "Product Builder",
    "VoltWise AI",
    "Scholar Notify",
    "Information Technology",
    "Engineering",
  ],
  authors: [{ name: "Mohamed Thameem", url: "https://github.com/thameem-07" }],
  creator: "Mohamed Thameem",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://github.com/thameem-07",
    title: "Mohamed Thameem — Software Development · Product Building · Experimentation",
    description:
      "I build to understand. I experiment to learn. I break things to see why. Then I build them better.",
    siteName: "Mohamed Thameem Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Thameem — Software Development · Product Building",
    description: "I build to understand. I experiment to learn. I break things to see why. Then I build them better.",
  },
};

export const viewport: Viewport = {
  themeColor: "#0B0D0C",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark scroll-smooth`}
    >
      <body className="bg-[#0B0D0C] text-[#F4F5F2] font-sans antialiased selection:bg-[#8FE388] selection:text-[#0B0D0C] min-h-screen flex flex-col">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1 w-full">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
