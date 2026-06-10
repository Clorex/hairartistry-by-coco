"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-luxury-black"><div className="page-container">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('/images/hero-bg.jpg')" }} />
        <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/70 to-luxury-black/20" />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/60 via-transparent to-luxury-black/80" />
      </div>

      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gold/40 to-transparent" />

      <div className="relative z-10 page-container lg:px-12 flex flex-col justify-center min-h-screen pt-28">
        <div className="max-w-3xl">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="flex items-center gap-4 mb-6">
            <div className="w-8 h-px bg-gold" />
            <span className="section-label">Where Artistry Meets Transformation</span>
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5 }} className="font-serif text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold leading-none mb-6">
            <span className="block text-luxury-light">Hair That</span>
            <span className="block gold-text italic">Elevates</span>
            <span className="block text-luxury-light text-5xl md:text-6xl lg:text-7xl mt-2">Every Version of You.</span>
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.8 }} className="font-body font-light text-sm md:text-base tracking-wide text-luxury-light/70 max-w-md mb-10 leading-relaxed">
            Luxury hair craftsmanship by <span className="text-gold">Coco.</span><br />For women who refuse to settle.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1 }} className="flex flex-col sm:flex-row gap-4">
            <Link href="/booking" className="btn-gold text-center">Book Your Appointment</Link>
            <Link href="/gallery" className="btn-ghost text-center">Explore Our Gallery</Link>
          </motion.div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.3 }} className="absolute bottom-24 left-6 lg:left-12 flex gap-10 md:gap-16">
          {[
            { number: "500+", label: "Clients Served" },
            { number: "8+", label: "Years Experience" },
            { number: "100%", label: "Premium Quality" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col">
              <span className="font-serif text-2xl md:text-3xl text-gold font-bold">{stat.number}</span>
              <span className="font-body text-xs text-luxury-light/50 tracking-wider uppercase mt-1">{stat.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="section-label text-[0.55rem]">Scroll to discover the magic</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <ChevronDown size={16} className="text-gold" />
          </motion.div>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.8 }} className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 hidden xl:flex flex-col items-end gap-2">
        <span className="font-script text-6xl text-gold/30">Coco</span>
        <span className="font-body text-xs tracking-[0.3em] uppercase text-luxury-light/20">Master Hair Artist</span>
      </motion.div>
    </div></section>
  );
}











