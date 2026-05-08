import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/ui/Navbar";
import Preloader from "@/components/ui/Preloader";
import ScrollToTop from "@/components/ui/ScrollToTop";

export const metadata: Metadata = {
  title: "RONINSCRIPT.DEV | Portfolio",
  description: "Full-Stack Developer, Rust, 3D Artist, Portfolio",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col font-sans overflow-x-hidden">
        <Preloader />
        <Navbar />
        <main className="grow">{children}</main>
        <ScrollToTop />
      </body>
    </html>
  );
}
