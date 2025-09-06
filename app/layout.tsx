import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Financial Dashboard",
  description: "WealthElite-style dashboard built with Next.js 14 + Tailwind + Recharts",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen">
        {children}
      </body>
    </html>
  );
}
