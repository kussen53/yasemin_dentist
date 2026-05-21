import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Diş Hekimi Yasemin Ulusan Soyman - Maltepe, İstanbul | Nazik Diş Bakımı",
  description: "Deneyimli Diş Hekimi Yasemin Ulusan Soyman Maltepe, İstanbul'da kişiye özel diş sağlığı hizmetleri sunar. Nazik tedavi, modern teknikler. Hemen randevu alın.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr">
      <body
        className={`${geistSans.variable} ${playfair.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
