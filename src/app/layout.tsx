import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import { Cursor } from "@/components/chrome/Cursor";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { SmoothScroll } from "@/components/chrome/SmoothScroll";
import { getProfile } from "@/lib/queries";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const title = profile ? `${profile.name} — ${profile.role}` : "Atelier";
  const description = profile?.bio ?? "A cinematic full-stack portfolio.";
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return {
    metadataBase: new URL(url),
    title: {
      default: title,
      template: `%s — ${profile?.name ?? "Atelier"}`,
    },
    description,
    openGraph: {
      title,
      description,
      type: "website",
      url,
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-void text-ivory">
        <div className="grain" />
        <div className="vignette" />
        <ScrollProgress />
        <Cursor />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
