import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ChatWidget from "@/components/ChatWidget";
import CommandPalette from "@/components/CommandPalette";
import AmbientBackground from "@/components/AmbientBackground";
import MatrixRain from "@/components/MatrixRain";
import ScrollGraphic from "@/components/ScrollGraphic";
import SideDecor from "@/components/SideDecor";
import RoamingBot from "@/components/RoamingBot";
import AtomsBackground from "@/components/AtomsBackground";
import VoiceGreeting from "@/components/VoiceGreeting";
import { LanguageProvider } from "@/components/LanguageProvider";
import Footer from "@/components/Footer";
import CustomCursor from "@/components/CustomCursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mridul Krishna Purohit | Full-Stack Developer",
  description: "Portfolio of Mridul Krishna Purohit, a full-stack developer based in Dehradun. Explore projects, research write-ups, and get in touch for freelance work.",
  openGraph: {
    title: "Mridul Krishna Purohit | Full-Stack Developer",
    description: "Portfolio showcasing full-stack projects, research write-ups, and freelance availability.",
    url: "https://mridulpurohit.com",
    siteName: "Mridul Krishna Purohit",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mridul Krishna Purohit | Full-Stack Developer",
    description: "Portfolio showcasing full-stack projects and research write-ups.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-black">
        <LanguageProvider>
          <CustomCursor />
          <AmbientBackground />
          <AtomsBackground />
          <MatrixRain />
          <ScrollGraphic />
          <SideDecor />
          <RoamingBot />
          {children}
          <Footer />
          <VoiceGreeting />
          <ChatWidget />
          <CommandPalette />
        </LanguageProvider>
      </body>
    </html>
  );
}