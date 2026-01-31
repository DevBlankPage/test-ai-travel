import type { Metadata } from "next";
import Header from "@/components/home/Header";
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
    <>
      <Header />
      <main className="flex h-[calc(100svh-4rem)] flex-col items-center justify-center bg-blue-50/40 p-10 mx-auto">
        {children}
      </main>

    </>
  );
}
