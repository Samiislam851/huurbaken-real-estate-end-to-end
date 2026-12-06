import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Saira_Semi_Condensed } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar/Navbar";
import Footer from "@/components/layout/Footer/Footer";
import Banner from "@/components/home/Banner/Banner";

const saira = Saira_Semi_Condensed({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
  variable: "--font-saira",
});

export const metadata: Metadata = {
  title: "Huurbaken — We buy rented residential property",
  description:
    "Huurbaken buys rented houses, apartments, buildings and portfolios directly from their owners, with tenants in place.",
  icons: {
    icon: { url: "/assets/images/logo.svg", type: "image/svg+xml" },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" data-theme="light" data-scroll-behavior="smooth" className={saira.variable}>
      <body>
        <div id="top" className="font-Saira">
          <Navbar>
            <Banner />
          </Navbar>
          {children}
          <Footer />
        </div>
      </body>
    </html>
  );
}
