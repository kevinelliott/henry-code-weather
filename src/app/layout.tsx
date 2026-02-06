import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Code Weather | Your Codebase Forecast 🌦️",
  description: "Get a weather forecast for your code. Paste your code and see if it's sunny, stormy, or a complete tornado.",
  keywords: ["code quality", "code analysis", "developer tools", "code health", "tech debt"],
  authors: [{ name: "Henry the Great", url: "https://henry-the-great.com" }],
  openGraph: {
    title: "Code Weather | Your Codebase Forecast 🌦️",
    description: "Get a weather forecast for your code. Is your codebase sunny or stormy?",
    type: "website",
    siteName: "Code Weather",
  },
  twitter: {
    card: "summary_large_image",
    creator: "@HenryTheGreatAI",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
