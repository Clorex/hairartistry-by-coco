"use client";
import { motion } from "framer-motion";

export default function AboutHero() {
  return (
    <section className="relative pt-40 pb-20 px-6 bg-luxury-black overflow-hidden"><div className="page-container">

      <div className="absolute inset-0 bg-gradient-to-r from-luxury-black via-luxury-black/80 to-luxury-black/40" />

      <div className="relative z-10 page-container text-center">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-serif text-6xl md:text-7xl font-bold leading-none"
        >
          <span className="block text-luxury-light">Meet</span>
          <span className="block gold-text italic">Coco.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 font-body text-sm text-luxury-light/60 tracking-[0.2em] uppercase"
        >
          Master Hair Artist - Creative Visionary - Educator
        </motion.p>
      </div>
    </div></section>
  );
}











