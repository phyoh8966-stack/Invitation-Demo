import type { Metadata } from "next";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Digital Wedding Invitation - Live Demo",
  description: "Explore a live demo of an interactive digital wedding invitation.",
  openGraph: {
    title: "Digital Wedding Invitation - Live Demo",
    description: "Explore a live demo of an interactive digital wedding invitation.",
    siteName: "Digital Wedding Invitation",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Wedding Invitation - Live Demo",
    description: "Explore a live demo of an interactive digital wedding invitation.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased selection:bg-amber-100">{children}</body>
    </html>
  );
}