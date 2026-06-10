"use client";
import { motion } from "framer-motion";

export default function AboutStory() {
  return (
    <section className="bg-luxury-black py-36 px-6"><div className="page-container">
      <div className="page-container text-center">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="font-serif text-4xl md:text-5xl font-bold mb-8"
        >
          More Than a Hairstylist.
          <span className="gold-text italic block mt-2">
            A Transformation Partner.
          </span>
        </motion.h2>

        <p className="font-body text-sm text-luxury-light/60 leading-loose">
          Coco is a luxury hair artist committed to precision, elegance,
          and confidence-building transformations. Every installation,
          braid, wig, and style is engineered with meticulous attention to detail.
        </p>

      </div>
    </div></section>
  );
}











