import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ThaiYo Craft Sato | Celebrate the Thai Way",
  description: "ThaiYo Craft Sato — a premium Thai craft drink.",
  applicationName: "ThaiYo Craft Sato",
  keywords: ["ThaiYo", "Thai Sato", "craft drink", "sticky rice sato"],
  icons: {
    icon: "/images/thaiyo_logo.png",
    shortcut: "/images/thaiyo_logo.png",
  },
  openGraph: {
    title: "ThaiYo Craft Sato | Celebrate the Thai Way",
    description: "Discover a premium Thai craft drink rooted in rice, place and community.",
    type: "website",
    locale: "th_TH",
  },
  twitter: {
    card: "summary_large_image",
    title: "ThaiYo Craft Sato | Celebrate the Thai Way",
    description: "Discover a premium Thai craft drink rooted in rice, place and community.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#f8f0e6",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="th">
      <body>{children}</body>
    </html>
  );
}
