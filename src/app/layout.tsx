import type { Metadata, Viewport } from "next";
import {
  Inter,
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/config/site";
import { LanguageProvider } from "@/context/LanguageContext";
import { ResumeModalProvider } from "@/context/ResumeModalContext";
import { ResumeModal } from "@/components/resume/ResumeModal";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ScrollProgress } from "@/components/navigation/ScrollProgress";
import { FloatingDock } from "@/components/navigation/FloatingDock";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#e8e8e5",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  title: {
    default: siteConfig.title,
    template: `%s | Dimas Satrio Nugroho`,
  },
  description: siteConfig.description,
  keywords: [
    "Dimas Satrio Nugroho",
    "Web Developer",
    "Laravel Developer",
    "PHP Developer",
    "Portfolio",
    "Indonesia",
    "Tangerang",
    "Full Stack Developer",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} ${plusJakartaSans.variable} overflow-x-clip max-w-full w-full`}
    >
      <body className="min-h-dvh flex flex-col font-sans antialiased overflow-x-clip max-w-full w-full" style={{ background: "#f5f5f2", color: "#111114" }}>
        <LanguageProvider>
          <ResumeModalProvider>
            <SmoothScroll />
            <ScrollProgress />
            <Navbar />
            <main className="flex-1 w-full max-w-full overflow-x-clip">{children}</main>
            <Footer />
            <FloatingDock />
            <ResumeModal />
          </ResumeModalProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
