"use client";
import { motion } from "framer-motion";

export default function GalleryHero() {
  return (
    <section className="pt-40 pb-20 px-6 text-center"><div className="page-container">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-6xl md:text-7xl font-bold"
      >
        The Work Speaks
        <span className="gold-text italic block mt-2">
          For Itself.
        </span>
      </motion.h1>
    </div></section>
  );
}











