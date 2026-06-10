import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GalleryHero from "@/components/gallery/GalleryHero";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata = {
  title: "Gallery | HairArtistry By Coco",
  description:
    "Browse Coco's luxury hair portfolio - premium installations, bridal styling, and stunning transformations.",
};

export default function GalleryPage() {
  return (
    <main className="bg-luxury-black">
      <Navbar />
      <GalleryHero />
      <GalleryGrid />
      <Footer />
    </main>
  );
}











