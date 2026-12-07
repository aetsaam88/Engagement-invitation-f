import type { Metadata, Viewport } from "next";
import { Great_Vibes, Cormorant_Garamond, Cinzel } from "next/font/google";

const greatVibes = Great_Vibes({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-caps",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Engagement Ceremony — Moiz & Malaika",
  description:
    "You are warmly invited to celebrate the Engagement Ceremony of Moiz & Malaika.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1e2918",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${greatVibes.variable} ${cormorantGaramond.variable} ${cinzel.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}