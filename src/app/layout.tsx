import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "AOM Digital | IT Services & Digital Solutions in Brisbane",
  description: "AOM Digital is a leading IT services company in Brisbane, Australia. We specialize in web development, app development, digital marketing, and IT consulting to help your business grow.",
  keywords: "IT services Brisbane, web development Brisbane, app development Australia, digital marketing, software development, AOM Digital",
  authors: [{ name: "AOM Digital" }],
  openGraph: {
    title: "AOM Digital | IT Services & Digital Solutions in Brisbane",
    description: "Transform your business with cutting-edge digital solutions. Web development, app development, and digital marketing services in Brisbane.",
    url: "https://aomdigital.com.au",
    siteName: "AOM Digital",
    locale: "en_AU",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>
        <Header />
        <main className="pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
