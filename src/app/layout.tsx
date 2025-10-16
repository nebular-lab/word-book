import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavigationHistoryProvider } from "@/components/providers/navigation-history-provider";
import { Toaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "英単語帳アプリ",
  description: "英単語帳アプリ",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} h-screen antialiased`}
      >
        {/* <NavigationHistoryProvider> */}
          {children}
          <Toaster position="top-right" />
        {/* </NavigationHistoryProvider> */}
      </body>
    </html>
  );
}
