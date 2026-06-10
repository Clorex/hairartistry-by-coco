import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookingHero from "@/components/booking/BookingHero";
import BookingForm from "@/components/booking/BookingForm";

export default function BookingPage() {
  return (
    <main className="bg-luxury-black">
      <Navbar />
      <BookingHero />
      <BookingForm />
      <Footer />
    </main>
  );
}











