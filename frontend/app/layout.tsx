import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "TourFlow AI — Personalized Dynamic Tour Planning",
  description: "Plan, price, book, and adapt your trips dynamically. Operator console included.",
  icons: { icon: "/logo.svg", apple: "/logo.png" },
  openGraph: {
    title: "TourFlow AI — Trips that plan themselves",
    description: "Personalized dynamic tour planning that adapts when plans break.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "TourFlow AI desk-globe logo" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 font-sans text-ink-900 antialiased">
        {children}
      </body>
    </html>
  );
}
