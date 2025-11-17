import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "Tp NEXT.JS",
  description: "Authentication system with Next.js and MongoDB",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Products", href: "/products" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Predictions", href: "/predictions" },
  ];

  return (
    <html lang="en">
      <body className="antialiased">
        <Navbar links={navLinks} />
        {children}
      </body>
    </html>
  );
}
