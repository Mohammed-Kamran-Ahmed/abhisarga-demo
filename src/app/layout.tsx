import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CinemaCursorSpotlight } from "@/components/cinema/CinemaCursorSpotlight";

export const metadata: Metadata = {
  title: "ABHISARGA 2027 | Retro & Indian Cinema — IIIT Sri City",
  description:
    "Annual Techno-Cultural Fest of IIIT Sri City (March 11–13, 2027). Celebrating Retro & Indian Cinema with national AI hackathons, pro-shows, cultural competitions, and 8+ Lakhs in prizes.",
  keywords: [
    "Abhisarga 2027",
    "IIIT Sri City",
    "Techno Cultural Fest",
    "Retro Indian Cinema",
    "Agentica Hackathon",
    "IdeaVerse",
    "Cosmix",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Lora:wght@400;500;600;700&family=Playfair+Display:wght@600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-cinema-dark text-parchment-100 font-sans antialiased selection:bg-marquee-gold selection:text-cinema-dark">
        <CinemaCursorSpotlight />
        <Navbar />
        <main className="relative min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
