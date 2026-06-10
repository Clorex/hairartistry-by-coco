"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";

export default function AboutTeaser() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="bg-luxury-black py-36 px-6 overflow-hidden"><div className="page-container">
      <div className="page-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -60 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, ease: "easeOut" }} className="relative">
            <div className="relative aspect-[3/4] overflow-hidden">
              <div className="w-full h-full bg-luxury-charcoal bg-cover bg-center" style={{ backgroundImage: "url('/images/about-main.jpg')" }} />
              <div className="absolute -bottom-4 -right-4 w-full h-full border border-gold/30 z-[-1]" />
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="absolute -bottom-6 -left-6 bg-luxury-charcoal border border-gold/30 p-6 max-w-[180px]">
              <span className="font-script text-4xl text-gold block mb-1">8+</span>
              <span className="font-body text-[0.6rem] tracking-[0.2em] uppercase text-luxury-light/60 leading-relaxed">Years of Luxury Hair Artistry</span>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 60 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }} className="lg:pl-8">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-gold" />
              <span className="section-label">Meet the Artist</span>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-8">
              <span className="block text-luxury-light">Meet</span>
              <span className="block gold-text italic">Coco.</span>
              <span className="block text-luxury-light text-2xl md:text-3xl font-normal mt-3">Master Hair Artist & Educator.</span>
            </h2>
            <div className="gold-divider w-20 mb-8" />
            <p className="font-body font-light text-luxury-light/70 leading-loose text-sm mb-6">
              Coco is a luxury hair artist with over <span className="text-gold">8 years of experience</span> crafting bespoke hair experiences for women who know their worth. Every installation, every braid, every transformation is a masterpiece engineered with precision, creativity, and love.
            </p>
            <p className="font-body font-light text-luxury-light/70 leading-loose text-sm mb-10">
              From intimate consultations to intricate installations, Coco does not just style hair. She elevates confidence. She tells stories. She creates art.
            </p>
            <div className="border-l-2 border-gold pl-6 mb-10">
              <p className="font-serif italic text-lg text-luxury-light/80 leading-relaxed">
                "Hair is not just what I do - it is how I empower women to feel like their absolute best selves."
              </p>
            </div>
            <Link href="/about" className="btn-gold">Get to Know Coco</Link>
          </motion.div>
        </div>
      </div>
    </div></section>
  );
}











