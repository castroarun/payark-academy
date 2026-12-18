import localFont from "next/font/local";
import { LLM_THEME_SCRIPT } from "@/lib/llm-theme";
import AppChrome from "@/components/layout/AppChrome";
import VoiceInput from "@/components/voice/VoiceInput";
import { podcastSplitScript } from "@/lib/podcast-split";
import "./globals.css";
// The shared look (colours, light/dark) for every page
import "./llm/llm.css";


// Fonts ship with the app (npm @fontsource-variable/*) instead of being fetched
// from Google at build time: on 16 Dec 2026 a Vercel build failed because the
// Google Fonts download didn't come through. Same families, variable weights.
const outfit = localFont({
  src: "../../node_modules/@fontsource-variable/outfit/files/outfit-latin-wght-normal.woff2",
  variable: "--font-display",
  weight: "100 900",
  display: "swap",
});

const inter = localFont({
  src: "../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-llm",
  weight: "100 900",
  display: "swap",
});

const jetbrains = localFont({
  src: "../../node_modules/@fontsource-variable/jetbrains-mono/files/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata = {
  title: "PayArk — From Zero to Payment Architect",
  description:
    "A structured, self-paced training academy for mastering enterprise payment systems. 44 modules, 4 certification levels, 32 weeks.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // suppressHydrationWarning: the theme script sets data-llm-theme on <html> before React loads
    <html lang="en" className={`${outfit.variable} ${jetbrains.variable} ${inter.variable}`} suppressHydrationWarning>
      <head>
        {/* One-time move of Podcast Lab ticks and notes after the Mindset split (18 Dec 2026). Runs before any page reads storage. */}
        <script dangerouslySetInnerHTML={{ __html: podcastSplitScript }} />
      </head>
      <body className="font-display antialiased bg-bg text-t1 min-h-screen">
        {/* Sets light/dark before first paint */}
        <script dangerouslySetInnerHTML={{ __html: LLM_THEME_SCRIPT }} />
        <AppChrome>{children}</AppChrome>
        {/* Mic button on whichever text box has focus */}
        <VoiceInput />
      </body>
    </html>
  );
}
