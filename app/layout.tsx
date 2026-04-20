import type { Metadata } from "next";
import { League_Spartan } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const league = League_Spartan({
  variable: "--font-league",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Invok App",
  description: "Generate Invioce faster with ease",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased",league.variable, "font-sans",)}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
