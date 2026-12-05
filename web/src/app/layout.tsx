import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DRN MOTORS | Mamak, Ankara Motosiklet Satış ve Servis",
  description:
    "DRN MOTORS Mamak/Ankara. Motosiklet satışı, servis, bakım ve yedek parça. Duran Can ile iletişime geçin.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}