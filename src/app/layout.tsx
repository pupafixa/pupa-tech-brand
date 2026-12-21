import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Pupafixa Technologies | Digital Product Solutions",
  description:
    "Pupafixa Technologies brings software engineering and practical product thinking to meaningful business problems.",
  openGraph: {
    title: "Pupafixa Technologies | Digital Product Solutions",
    description: "Software engineering and practical product thinking for meaningful business problems.",
    siteName: "Pupafixa Technologies",
    locale: "en_NG",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Pupafixa Technologies | Digital Product Solutions",
    description: "Software engineering and practical product thinking for meaningful business problems.",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={inter.variable}>{children}</body>
    </html>
  );
}
