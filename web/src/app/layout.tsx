import type { Metadata, Viewport } from "next";
import { Barlow_Condensed } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const display = Barlow_Condensed({
  subsets: ["latin", "latin-ext"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DRN MOTORS | Mamak, Ankara Motosiklet Satış ve Servis",
  description:
    "DRN MOTORS Mamak/Ankara. Motosiklet satışı, servis, bakım ve yedek parça. Duran Can ile iletişime geçin.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0a0a0a",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr" className={display.variable}>
      <body className="bg-neutral-950 antialiased">
        {children}
        <Script
          src="https://elfsightcdn.com/platform.js"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}