import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Stay Physical Record Store | Kaset Pita Jember",
  description: "Less Scroll, More Spin. Kenali Stay Physical Record Store di Jember, budaya kaset pita, dan cara memesan lewat Instagram.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
