import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sample-digital-invitation.vercel.app"),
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