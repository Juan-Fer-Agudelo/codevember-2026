import type { Metadata } from "next";
import localFont from "next/font/local";
import { HubShell } from "@/shared/hub/HubShell";
import "./globals.css";
import "./hub.css";

// Metropolis, released into the public domain (Unlicense), for both the display and the body type.
const display = localFont({
  src: [
    { path: "./fonts/metropolis-latin-700-normal.woff2", weight: "700" },
    { path: "./fonts/metropolis-latin-800-normal.woff2", weight: "800" },
    { path: "./fonts/metropolis-latin-900-normal.woff2", weight: "900" }
  ],
  variable: "--font-display",
  display: "swap"
});
const body = localFont({
  src: [
    { path: "./fonts/metropolis-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/metropolis-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/metropolis-latin-600-normal.woff2", weight: "600" }
  ],
  variable: "--font-body",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Codevember 2026",
  description: "One word, one real-time 3D experience, every day of November 2026.",
  authors: [{ name: "Juan Fernando Agudelo Colorado", url: "https://github.com/Juan-Fer-Agudelo" }],
  creator: "Juan Fernando Agudelo Colorado"
};

// The calendar, drawn on the GPU in the same renderer as the days, which open inside it (shared/hub).
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <div className="cv-root">
          <HubShell>{children}</HubShell>
        </div>
      </body>
    </html>
  );
}
