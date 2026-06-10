import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactHero from "@/components/contact/ContactHero";
import ContactForm from "@/components/contact/ContactForm";

export const metadata = {
  title: "Contact | HairArtistry By Coco",
  description: "Get in touch with Coco for bookings and inquiries.",
};

export default function ContactPage() {
  return (
    <main className="bg-luxury-black">
      <Navbar />
      <ContactHero />
      <ContactForm />
      <Footer />
    </main>
  );
}











