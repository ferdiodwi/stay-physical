import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const display = localFont({ src: "./fonts/anton.woff2", variable: "--display" });
const sans = localFont({ src: "./fonts/inter.woff2", variable: "--sans", weight: "100 900" });
const mono = localFont({ src: "./fonts/plex.woff2", variable: "--mono", weight: "500" });

export const metadata: Metadata = {
  title: "Stay Physical Record Store | Kaset Pita Jember",
  description: "Less Scroll, More Spin. Temukan koleksi kaset pita Stay Physical di Jember, Jawa Timur, dan pesan melalui Instagram.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${display.variable} ${sans.variable} ${mono.variable} antialiased`}
    >
      <body>
        <a href="#main-content" className="skip-link">
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
