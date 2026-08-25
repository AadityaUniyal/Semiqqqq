import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SentinelIQ — Autonomous Business Control Tower",
  description: "Continuously monitor business data, detect anomalies, investigate root causes, forecast impact, recommend governed actions, and measure whether those actions worked.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} antialiased bg-[#0a0e1a] text-[#f8fafc]`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
