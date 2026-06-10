import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MorowskisPizza — Online Ordering for Independent Pizzerias",
  description:
    "Stop paying 25% commissions to DoorDash. Launch your own branded online ordering system in minutes. Flat monthly fee, zero per-order cut.",
  openGraph: {
    title: "MorowskisPizza — Own Your Orders",
    description: "The online ordering platform built for independent pizzerias.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-white text-zinc-900 antialiased">
        {children}
      </body>
    </html>
  );
}
