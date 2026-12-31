import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Brand book (Typography, p.31-34): Plus Jakarta Sans everywhere; 600 headings, 400 body, 500 small text.
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ACOT AI — Dubai Property Intelligence",
  description:
    "Source-grounded answers on Dubai property prices, rental yields, communities and projects, built on official DLD records.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
