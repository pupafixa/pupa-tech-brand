import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pupafixa Technologies | Digital Product Solutions",
  description:
    "Pupafixa Technologies builds digital products and software solutions for practical business outcomes.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
