import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HairArtistry By Coco | Luxury Hair Art",
  description: "Premium hair artistry, bridal styling, custom wigs, and professional training by Coco. Book your luxury hair experience today.",
  keywords: "luxury hair, hair artistry, bridal hair, hair training, Coco, hair installation",
  openGraph: {
    title: "HairArtistry By Coco",
    description: "Where Artistry Meets Transformation",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-luxury-black text-luxury-light antialiased">
        <div className="noise-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}











