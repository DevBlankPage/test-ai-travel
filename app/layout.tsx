import type { Metadata } from "next";
import { Montserrat_Alternates } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import ConvexClientProvider from "@/app/ConvexClientProvider";
import { ThemeProvider } from "@/contexts/ThemeProvider";

import Progress from "@/components/Progress";
import { Toaster } from "@/components/ui/toaster";

import "./globals.css";

const inter = Montserrat_Alternates({ weight: "500", subsets: ["cyrillic"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://www.nomora.travel"),
  title: {
    default: "NOMORA - Your Smart AI Travel Planner",
    template: "%s | NOMORA - AI Travel Planner",
  },
  description:
    "NOMORA provides intelligent travel suggestions, personalized itineraries, and seamless trip planning powered by AI. Plan your perfect trip with ease.",
  keywords:
    "NOMORA, AI travel planner, smart travel, travel suggestions, destination insights, personalized itineraries, trip planning, travel tips, vacation planning",
  openGraph: {
    title: "NOMORA - Your Smart AI Travel Planner",
    description:
      "NOMORA provides intelligent travel suggestions, personalized itineraries, and seamless trip planning powered by AI. Plan your perfect trip with ease.",
    url: "https://www.nomora.travel",
    type: "website",
    siteName: "NOMORA",
    images: [
      {
        url: "opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "NOMORA AI Travel Planner",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <ConvexClientProvider>{children}</ConvexClientProvider>
          <Progress />
          <Analytics />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
