"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import {
  Scissors,
  Crown,
  Sparkles,
  GraduationCap,
  Palette,
  MessageCircle,
  Wand2,
} from "lucide-react";

const expertise = [
  {
    icon: Scissors,
    title: "Premium Hair Installations",
    description: "All textures, all styles, executed with precision.",
  },
  {
    icon: Crown,
    title: "Bridal & Special Occasion Styling",
    description: "Flawless looks for the most important days of your life.",
  },
  {
    icon: Sparkles,
    title: "Custom Wig Design & Customization",
    description: "Bespoke pieces built for your face, texture, and lifestyle.",
  },
  {
    icon: GraduationCap,
    title: "Professional Hair Education & Training",
    description: "Exclusive Master Class platform for serious students.",
  },
  {
    icon: Palette,
    title: "Advanced Colour & Treatments",
    description: "Colour artistry with professional-grade techniques.",
  },
  {
    icon: MessageCircle,
    title: "Luxury Hair Consultations",
    description: "Personalised guidance to build your ideal hair journey.",
  },
  {
    icon: Wand2,
    title: "Editorial & Creative Hair Design",
    description: "Bold, artistic looks for shoots, events, and campaigns.",
  },
];

export default function AboutExpertise() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      ref={ref}
      className="bg-luxury-charcoal py-36 px-6"
    ><div className="page-container">
      <div className="page-container">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="w-8 h-px bg-gold" />
            <span className="section-label">Ruth Rebecca's Expertise</span>
            <div className="w-8 h-px bg-gold" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="font-serif text-4xl md:text-5xl font-bold leading-tight"
          >
            <span className="block text-luxury-light">What She Does</span>
            <span className="block gold-text italic">Best.</span>
          </motion.h2>
        </div>

        {/* Expertise grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {expertise.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="luxury-card p-7 flex flex-col gap-4 group"
            >
              {/* Icon */}
              <div
                className="w-11 h-11 border border-gold/30 flex items-center 
                             justify-center group-hover:border-gold 
                             group-hover:bg-gold/5 transition-all duration-300"
              >
                <item.icon
                  size={18}
                  className="text-gold/70 group-hover:text-gold transition-colors duration-300"
                />
              </div>

              {/* Gold divider */}
              <div className="gold-divider w-8" />

              {/* Text */}
              <div>
                <h3 className="font-serif text-base text-luxury-light leading-snug mb-2">
                  {item.title}
                </h3>
                <p className="font-body font-light text-xs text-luxury-light/50 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div></section>
  );
}










