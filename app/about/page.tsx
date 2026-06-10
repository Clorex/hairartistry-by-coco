import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import AboutValues from "@/components/about/AboutValues";
import AboutExpertise from "@/components/about/AboutExpertise";
import AboutCTA from "@/components/about/AboutCTA";

export const metadata = {
  title: "About Coco | HairArtistry By Coco",
  description:
    "Meet Coco - Master Hair Artist, Professional Educator, and Creative Visionary behind HairArtistry By Coco.",
};

export default function AboutPage() {
  return (
    <main className="relative bg-luxury-black">
      <Navbar />
      <AboutHero />
      <AboutStory />
      <AboutExpertise />
      <AboutValues />
      <AboutCTA />
      <Footer />
    </main>
  );
}











