import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

import TrainingHero from "@/components/training/TrainingHero";
import TrainingCatalog from "@/components/training/TrainingCatalog";
import TrainingAccessGate from "@/components/training/TrainingAccessGate";
import TrainingCTA from "@/components/training/TrainingCTA";

export default function TrainingPage() {
  return (
    <>
      <Navbar />
      <TrainingHero />
      <TrainingCatalog />
      <TrainingAccessGate />
      <TrainingCTA />
      <Footer />
    </>
  );
}











