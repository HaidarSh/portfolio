import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ScrollProgress } from "@/components/chrome/ScrollProgress";
import { SmoothScroll } from "@/components/chrome/SmoothScroll";
import { themeScript } from "@/components/chrome/ThemeToggle";
import { getProfile } from "@/lib/queries";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const profile = await getProfile();
  const title = profile ? `${profile.name} — ${profile.role}` : "Portfolio";
  const description = profile?.bio ?? "Software engineer portfolio.";
  const url = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

  return {
    metadataBase: new URL(url),
    title: {
      default: title,
      template: `%s — ${profile?.name ?? "Portfolio"}`,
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
      className={`${inter.variable} ${jetbrains.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-full bg-bg text-fg">
        <ScrollProgress />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
