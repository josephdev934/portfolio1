import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import Nav from "@/components/Nav";
import Contact from "@/components/Contact";

export const metadata: Metadata = {
  title: "Joseph Akujieze | Fullstack Engineer",
  description: "Portfolio of Joseph Akujieze, fullstack engineer.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className="wrap">
          <Nav />
          {children}
          <Contact />
          <footer>© {new Date().getFullYear()} Joseph Akujieze</footer>
        </div>
      </body>
    </html>
  );
}
