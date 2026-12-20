import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { DraftVisualEditing } from "@/components/sanity/DraftVisualEditing";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { MotionProvider } from "@/components/motion/MotionProvider";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "YPark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-canvas text-ink-900">
        <MotionProvider>
          <SkipLink />
          {/* Announcement bar is built and shown in /_design; it stays disabled in the shell until P2 wires siteSettings. */}
          <Header />
          {children}
          <Footer />
        </MotionProvider>
        <Suspense fallback={null}>
          <DraftVisualEditing />
        </Suspense>
      </body>
    </html>
  );
}
