import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.maxfoxstudio.com"),
  title: "MAXFOX STUDIO — Creative Film & Media Agency",
  description:
    "Visual experiences that audiences remember. Brand films, commercials, high-retention social cuts, color grading, sound design, and visual identity from Ranchi, India.",
  keywords: [
    "MAXFOX STUDIO",
    "Creative Media Agency",
    "Brand Films",
    "Commercial Production",
    "Color Grading",
    "Ranchi Film Agency",
  ],
  icons: {
    icon: [
      { url: "/icons/favicon-48x48.png", type: "image/png", sizes: "48x48" },
      { url: "/icons/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/icons/favicon-144x144.png", type: "image/png", sizes: "144x144" },
      { url: "/icons/favicon-192x192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: [{ url: "/icons/favicon-144x144.png", type: "image/png" }],
    apple: [
      {
        url: "/icons/apple-touch-icon.png",
        type: "image/png",
        sizes: "180x180",
      },
    ],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`dark ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased selection:bg-[#D44816] selection:text-white">
        <ThemeProvider>
          <SmoothScroll />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
