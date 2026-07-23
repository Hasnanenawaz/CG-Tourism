import type { Metadata } from "next";
import { Fraunces, Work_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { FloatingPlanner } from "@/components/ai-planner/floating-planner";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Chhattisgarh Travel - Discover the Hidden Gem of India",
    template: "%s | Chhattisgarh Travel",
  },
  description:
    "Explore Chhattisgarh's breathtaking waterfalls, wildlife sanctuaries, tribal culture, and ancient temples. Plan your perfect trip with our AI-powered travel planner.",
  keywords: ["Chhattisgarh tourism", "Chhattisgarh travel", "Bastar", "Chitrakote Falls", "Kanger Valley"],
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Chhattisgarh Travel",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`h-full ${fraunces.variable} ${workSans.variable} ${plexMono.variable}`}>
      <body className="min-h-full flex flex-col antialiased bg-paper">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingPlanner />
      </body>
    </html>
  );
}
