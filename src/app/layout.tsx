import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "VistaSpace — AI Interior Designer App",
    template: "%s — VistaSpace",
  },
  description:
    "Transform any room with AI. VistaSpace redesigns your space in seconds — snap a photo, choose a style, and see the magic. Free to download.",
  metadataBase: new URL("https://vistaspace.app"),
  openGraph: {
    title: "VistaSpace — AI Interior Designer App",
    description:
      "Transform any room with AI. Snap a photo, choose a style, see the magic.",
    type: "website",
    url: "https://vistaspace.app",
  },
  twitter: {
    card: "summary_large_image",
    title: "VistaSpace — AI Interior Designer App",
    description: "Transform any room with AI in seconds.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${jakarta.variable} antialiased min-h-screen bg-background flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
