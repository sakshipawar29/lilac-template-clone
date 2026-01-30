import "./globals.css";
import Navbar from "@/components/Navbar";
import { DM_Serif_Display, Inter } from "next/font/google";

const headingFont = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-heading",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

