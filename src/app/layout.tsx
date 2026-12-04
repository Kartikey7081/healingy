import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import  Footer  from "@/components/layout/Footer/Footer";

export const metadata: Metadata = {
  title: {
    default: "Healingy",
    template: "%s | Healingy",
  },
  description:
    "Healingy provides professional wellness and consultation services.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Header />

        <main>{children}</main>
        <Footer/>
      </body>
    </html>
  );
}