"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";

export default function BookingCTA() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section ref={ref} className="relative py-28 lg:py-40 px-6 overflow-hidden"><div className="page-container">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/booking-bg.jpg')" }} />
        <div className="absolute inset-0 bg-luxury-black/85" />
      </div>
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none overflow-hidden">
          {["BOOK WITH US", "BOOK WITH US", "BOOK WITH US"].map((text, i) => (
            <span key={i} className="font-serif font-black text-6xl md:text-8xl lg:text-9xl text-white/[0.03] whitespace-nowrap leading-tight select-none">{text}</span>
          ))}
        </div>
        <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="font-serif text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6">
          <span className="block text-luxury-light">Ready for Your Hair</span>
          <span className="block gold-text italic">Transformation?</span>
        </motion.h2>
        <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="font-body font-light text-luxury-light/70 text-sm max-w-lg mx-auto mb-10 leading-relaxed">
          Do not wait. Secure your appointment with Coco today and step into the most confident version of yourself.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="flex flex-col items-center gap-4">
          <Link href="/booking" className="btn-gold">Book With Coco</Link>
          <p className="font-body text-[0.6rem] text-luxury-light/40 tracking-[0.15em] uppercase">Available for Installations  Bridal  Training  Consultations</p>
          <p className="font-body text-[0.6rem] text-luxury-light/30 tracking-[0.1em]">Booking confirmation within 24 hours.</p>
        </motion.div>
      </div>
    </div></section>
  );
}











