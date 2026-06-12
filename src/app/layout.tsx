import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Poppins, Noto_Sans_Devanagari, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-noto-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://karankattepatil.in"),
  title: {
    default: "Karan Katte Patil | Top cha vishay",
    template: "%s | Top cha vishay — Karan Katte Patil",
  },
  description:
    "Satara's most trusted local voice. 23K+ Instagram followers, 20K+ Facebook, 20+ verified brand collaborations. Book your brand collab today.",
  keywords: ["Karan Katte Patil", "Top cha vishay", "Satara influencer", "Marathi creator", "Satara digital creator", "brand collaboration Satara"],
  authors: [{ name: "Karan Katte Patil" }],
  openGraph: {
    title: "Karan Katte Patil | Top cha vishay",
    description: "Satara's most trusted local voice. 23K+ followers, 20+ brand collaborations. Book your brand collab today → @karan_kattepatil_777",
    type: "website",
    locale: "mr_IN",
    siteName: "Top cha vishay",
    images: ["/og-image.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Karan Katte Patil | Top cha vishay",
    description: "Satara's most trusted local voice. 23K+ followers, 20+ brand collaborations.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="mr"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} ${notoDevanagari.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Providers>
          <Navbar />
          <main className="flex-1 pt-16 md:pt-18">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
