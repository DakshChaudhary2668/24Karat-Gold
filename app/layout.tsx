import type { Metadata } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.scss";

const display = localFont({
  src: [
    {path: "./fonts/display.ttf", weight: "500", style: "normal"},
    {path: "./fonts/display-italic.ttf", weight: "500", style: "italic"},
  ],
  variable: "--display",
  display: "swap",
});
const sans = localFont({src: "./fonts/sans.ttf", variable: "--sans", display: "swap"});

export const metadata: Metadata = {
  title: "24 Karats Gold | Sell Gold & Understand Its Value",
  description: "Explore gold valuation, selling gold, pledged-gold support and silver and diamond services. Meet 24 Karats Gold in Habsiguda, Hyderabad.",
};
export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en-IN" className={display.variable + " " + sans.variable}><body>{children}</body></html>;
}
