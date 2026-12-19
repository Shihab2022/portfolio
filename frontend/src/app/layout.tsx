import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Md Shihab Uddin | Full-Stack Engineer",
  description:
    "Full-stack engineer with 3+ years building production web applications with React.js, Node.js, and PostgreSQL. Specialized in geospatial visualization (Deck.gl, Mapbox, Kepler.gl), real-time systems, and AI integrations.",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/favicon.png", type: "image/png", sizes: "256x256" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
