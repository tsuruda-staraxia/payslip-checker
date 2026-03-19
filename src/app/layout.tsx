import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Japan Payslip Checker",
  description: "Check if your Japanese payslip is correct. Verify overtime pay, social insurance, and tax deductions.",
  openGraph: {
    title: "Japan Payslip Checker",
    description: "Check if your Japanese payslip is correct.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geist.className} antialiased`}>{children}</body>
    </html>
  );
}
