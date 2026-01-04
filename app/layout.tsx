import "./globals.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { Inter } from "next/font/google";
import { ThemeProvider } from "./providers/theme-provider";

/* ------------------------------
   FONT — OPTIMIZED & STABLE
-------------------------------- */

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

/* ------------------------------
   METADATA — CENTRAL AUTHORITY
-------------------------------- */

export const metadata: Metadata = {
  metadataBase: new URL("https://ntekx.com"),

  title: {
    default: "NTEKX — Technology, Engineered",
    template: "%s — NTEKX",
  },

  description:
    "NTEKX is a technology engineering firm focused on building scalable systems, resilient architectures, and long-term digital foundations.",

  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180" }],
  },

  openGraph: {
    title: "NTEKX — Technology, Engineered",
    description:
      "Engineering digital systems with clarity, structure, and long-term intent.",
    url: "https://ntekx.com",
    siteName: "NTEKX",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "NTEKX — Technology, Engineered",
    description:
      "Engineering digital systems with clarity, structure, and long-term intent.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

/* ------------------------------
   ROOT LAYOUT
-------------------------------- */

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" data-theme="dark">
      <body
        className={`
          ${inter.variable}
          antialiased
          bg-[var(--canvas-base)]
          text-[var(--text-primary)]
        `}
      >
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
