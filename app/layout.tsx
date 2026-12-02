import type { Metadata } from "next";
import "./globals.css";
import DocumentLocale from "@/components/DocumentLocale";

export const metadata: Metadata = {
  title: "Surface Renaud Inc | Premium Tile Installation & Architectural Surfaces",
  description: "Surface Renaud Inc – Specialists in tile installation, custom showers, heated floors, and architectural coatings. Brownsburg-Chatham, Quebec.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body><DocumentLocale />{children}</body>
    </html>
  );
}
