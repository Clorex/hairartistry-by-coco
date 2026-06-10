"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const values = [
  {
    number: "01",
    title: "Precision",
    description:
      "Every braid, every installation, every treatment is executed with meticulous attention to detail. There are no shortcuts in Ruth Rebecca's chair.",
  },
  {
    number: "02",
    title: "Authenticity",
    description:
      "No shortcuts. No compromises. Only genuine, lasting results that reflect the real you — beautifully enhanced.",
  },
  {
    number: "03",
    title: "Empowerment",
    description:
      "Great hair builds confidence. Ruth Rebecca's work is about helping women step into their power and feel unstoppable.",
  },
  {
    number: "04",
    title: "Education",
    description:
      "She believes in lifting other women up through knowledge and professional development. The next generation of artists deserves the best.",
  },
  {
    number: "05",
    title: "Luxury",
    description:
      "Your experience should feel as premium as your results. Every visit is designed to feel exclusive, warm, and unforgettable.",
  },
];

export default function AboutValues() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="relative bg-luxury-black py-36 px-6 overflow-hidden"
    ><div className="page-container">
      {/* Top gold line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* Bottom gold line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />

      {/* Large background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="font-serif font-black text-[20vw] text-white/[0.015] whitespace-nowrap select-none">
          VALUES
        </span>
      </div>

      <div className="relative z-10 page-container">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="w-8 h-px bg-gold" />
            <span className="section-label">What Ruth Rebecca Stands For</span>
            <div className="w-8 h-px bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl font-bold leading-tight"
          >
            <span className="block text-luxury-light">The Principles</span>
            <span className="block gold-text italic">She Lives By.</span>
          </motion.h2>
        </div>

        {/* Values list */}
        <div className="flex flex-col gap-0">
          {values.map((value, i) => (
            <motion.div
              key={value.number}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15 }}
              className="group border-b border-gold/10 last:border-b-0
                         py-10 grid grid-cols-1 md:grid-cols-[120px_1fr_1fr]
                         gap-10 items-start hover:bg-gold/[0.02]
                         transition-colors duration-300 px-4"
            >
              {/* Number */}
              <div>
                <span
                  className="font-serif text-5xl font-bold text-gold/20
                               group-hover:text-gold/40 transition-colors duration-300"
                >
                  {value.number}
                </span>
              </div>

              {/* Title */}
              <div className="flex items-start gap-4">
                <div className="w-px h-full bg-gold/20 hidden md:block mt-2" />
                <h3
                  className="font-serif text-3xl md:text-4xl text-luxury-light
                               group-hover:text-gold transition-colors duration-500"
                >
                  {value.title}
                </h3>
              </div>

              {/* Description */}
              <p className="font-body font-light text-sm text-luxury-light/60 leading-loose">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div></section>
  );
}










