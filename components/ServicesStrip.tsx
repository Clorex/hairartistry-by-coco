"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Scissors, Crown, Sparkles, GraduationCap, MessageCircle, Wand2 } from "lucide-react";

const services = [
  { icon: Scissors, label: "Premium Hair Installations" },
  { icon: Crown, label: "Bridal & Occasion Styling" },
  { icon: Sparkles, label: "Custom Wig Design" },
  { icon: GraduationCap, label: "Professional Hair Training" },
  { icon: MessageCircle, label: "Personal Consultations" },
  { icon: Wand2, label: "Hair Transformations" },
];

export default function ServicesStrip() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="bg-luxury-charcoal border-y border-gold/10 py-10"><div className="page-container">
      <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="text-center mb-8">
        <span className="section-label">What We Specialize In</span>
      </motion.div>
      <div className="site-container">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-10">
          {services.map((service, i) => (
            <motion.div
              key={service.label}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center gap-3 group cursor-pointer"
            >
              <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                <service.icon size={20} className="text-gold/70 group-hover:text-gold transition-colors duration-300" />
              </div>
              <span className="font-body text-[0.6rem] tracking-[0.15em] uppercase text-luxury-light/50 group-hover:text-gold/80 transition-colors duration-300 text-center leading-relaxed">
                {service.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div></section>
  );
}











