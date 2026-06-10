import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import ServicesStrip from "@/components/ServicesStrip";
import AboutTeaser from "@/components/AboutTeaser";
import GalleryTeaser from "@/components/GalleryTeaser";
import ServicesSection from "@/components/ServicesSection";
import TrainingTeaser from "@/components/TrainingTeaser";
import Testimonials from "@/components/Testimonials";
import BookingCTA from "@/components/BookingCTA";
import SocialStrip from "@/components/SocialStrip";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <ServicesStrip />
      <AboutTeaser />
      <GalleryTeaser />
      <ServicesSection />
      <TrainingTeaser />
      <Testimonials />
      <BookingCTA />
      <SocialStrip />
      <Footer />
    </main>
  );
}











