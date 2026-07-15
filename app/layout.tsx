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
  metadataBase: new URL("https://shine-kyaw.github.io/shinekyaw/"),
  title: "Shine Kyaw — Business, Markets & Technology",
  description: "A living portfolio of projects, research, and ideas across business, economics, investing, AI, and technology.",
  alternates: { canonical: "/" },
  openGraph: { title: "Shine Kyaw — Field Journal", description: "Projects, research, and ideas across business, markets, and technology.", url: "/", siteName: "Shine Kyaw — Field Journal", type: "website" },
  other: {
    "codex-preview": "development",
  },
  icons: {
    icon: "/shinekyaw/favicon.svg",
    shortcut: "/shinekyaw/favicon.svg",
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
