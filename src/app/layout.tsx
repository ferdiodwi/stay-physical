import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "Stay Physical Record Store | Kaset Pita Jember",
  description: "Less Scroll, More Spin. Temukan koleksi kaset pita Stay Physical di Jember, Jawa Timur, dan pesan melalui Instagram.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
     
    >
      <body>
        {children}
      </body>
    </html>
  );
}
