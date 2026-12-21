import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    default: "Sylora — Learn Sylheti, naturally",
    template: "%s · Sylora",
  },
  description:
    "Learn everyday Sylheti words and phrases through short, friendly lessons with clear transliteration and simple English meanings.",
  applicationName: "Sylora",
  keywords: ["Sylheti", "language learning", "Sylheti phrases", "beginner"],
  openGraph: {
    title: "Sylora — Learn Sylheti, naturally",
    description:
      "Short, friendly lessons with clear transliteration and simple English meanings.",
    siteName: "Sylora",
    type: "website",
  },
};

export const viewport = {
  themeColor: "#f7f8f5",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${manrope.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
