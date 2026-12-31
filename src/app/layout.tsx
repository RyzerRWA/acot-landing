import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Brand book (Typography, p.31-34): Plus Jakarta Sans everywhere; 600 headings, 400 body, 500 small text.
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AskACOT — Dubai property research",
  description:
    "Sale prices, rents and gross yields for Dubai, with sources. Built on DLD records and market data.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
