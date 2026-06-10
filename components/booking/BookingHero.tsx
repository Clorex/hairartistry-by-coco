"use client";
import { motion } from "framer-motion";

export default function BookingHero() {
  return (
    <section className="pt-40 pb-20 text-center px-6"><div className="page-container">
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-6xl font-bold"
      >
        Book With
        <span className="gold-text italic block mt-2">
          Coco.
        </span>
      </motion.h1>
    </div></section>
  );
}











