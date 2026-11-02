import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ThaiYo Craft Sato | Celebrate the Thai Way",
  description: "ThaiYo Craft Sato — a premium Thai craft drink.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
