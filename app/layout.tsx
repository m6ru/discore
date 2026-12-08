import type { Metadata, Viewport } from "next";
import { Manrope, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { AppChrome } from "@/components/layout/app-chrome";
import { Splash } from "@/components/layout/splash";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

/** Headings and big numbers (`font-display`). */
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin", "latin-ext"],
});

/** The name plus its line (owner, 2026-12-08: discTable, "märgi tabelisse"). */
const TITLE = "discTable – the disc golf scorecard";
const DESCRIPTION =
  "The disc golf scorecard for you and your friends. 180+ courses in Estonia, live scores and your stats. No account needed to start.";

// Link previews in chats use these plus app/opengraph-image.png (scripts/generate-icons.ts).
// On Vercel the image URL's origin comes from the deployment, so no metadataBase.
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  openGraph: { title: TITLE, description: DESCRIPTION, siteName: "discTable", type: "website" },
  twitter: { card: "summary_large_image" },
  manifest: "/manifest.webmanifest",
  // Home-screen app on iPhone: the page draws under the status bar (white clock);
  // the forest strip in the body keeps the clock readable on every page.
  appleWebApp: { statusBarStyle: "black-translucent" },
};

/** Forest status bar everywhere: browser chrome via theme-color, home-screen app via the strip. */
export const viewport: Viewport = {
  themeColor: "#1d3a2c",
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the splash script sets data-splash before React hydrates.
    <html
      lang="en"
      suppressHydrationWarning
      className={`${manrope.variable} ${jetbrainsMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col pt-[env(safe-area-inset-top)]">
        {/* Status bar strip: zero height in a browser tab, the clock's height in the home-screen app. */}
        <div aria-hidden className="fixed inset-x-0 top-0 z-[60] h-[env(safe-area-inset-top)] bg-primary" />
        <Splash />
        <AppChrome>{children}</AppChrome>
        <Toaster
          position="bottom-center"
          theme="light"
          offset="calc(3.5rem + env(safe-area-inset-bottom, 0px))"
        />
      </body>
    </html>
  );
}
