// REFERENCE ONLY — merge this font setup into your existing src/app/layout.tsx
// (Not meant to replace your whole layout, just shows what page.tsx expects.)

import type { Metadata } from "next";
import { Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PAIB — Pakistan Artificial Intelligence & Blockchain",
  description: "AI & Blockchain studio building Pakistan's digital future.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${sora.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

/*
Then in tailwind.config.ts, extend fontFamily:

theme: {
  extend: {
    fontFamily: {
      sans: ["var(--font-sora)"],
      mono: ["var(--font-jetbrains-mono)"],
    },
  },
},
*/