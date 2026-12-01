import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Agenomics Live | Accountable Agent Work",
  description: "Commission, inspect, evaluate, and accept agent work with evidence at every step.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
