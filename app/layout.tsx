import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ReLaptop® | Certified Refurbished Laptops",
  description: "Quality-tested refurbished laptops from trusted brands, with transparent condition details and warranty options."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}