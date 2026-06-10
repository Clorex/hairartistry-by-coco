"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";

export default function AboutCTA() {
  const { ref, inView } = useInView({ threshold: 0.3, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="bg-luxury-charcoal py-36 px-6"
    ><div className="page-container">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          className="flex items-center justify-center gap-4 mb-6"
        >
          <div className="w-8 h-px bg-gold" />
          <span className="section-label">Ready to Begin?</span>
          <div className="w-8 h-px bg-gold" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
        >
          <span className="block text-luxury-light">Ready to Experience</span>
          <span className="block gold-text italic">the Difference?</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.4 }}
          className="font-body font-light text-luxury-light/60 text-sm leading-relaxed max-w-lg mx-auto mb-10"
        >
          Whether you're ready to book an appointment or want to learn from Ruth
          Rebecca herself — the next step is yours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link href="/booking" className="btn-gold inline-block text-center">
            Book an Appointment
          </Link>
          <Link href="/training" className="btn-ghost inline-block text-center">
            Learn About Training
          </Link>
        </motion.div>
      </div>
    </div></section>
  );
}










