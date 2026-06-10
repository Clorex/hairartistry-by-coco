"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import { Scissors, Crown, Sparkles, MessageCircle } from "lucide-react";

const services = [
  {
    icon: Scissors,
    name: "Premium Hair Installations",
    description: "Precision-crafted installations using the finest materials and professional techniques. From classic to editorial.",
    price: "Starting from [price]",
    href: "/services#installations",
    isAccent: false,
  },
  {
    icon: Crown,
    name: "Bridal & Occasion Styling",
    description: "Your special day deserves nothing less than perfection. Coco designs hairstyles that photograph beautifully and last all day.",
    price: "Starting from [price]",
    href: "/services#bridal",
    isAccent: false,
  },
  {
    icon: Sparkles,
    name: "Custom Wig Design & Styling",
    description: "Bespoke wigs engineered to match your unique texture, face shape, and personal aesthetic.",
    price: "Starting from [price]",
    href: "/services#wigs",
    isAccent: false,
  },
  {
    icon: MessageCircle,
    name: "Personal Hair Consultations",
    description: "Not sure where to start? Coco will assess your hair goals, lifestyle, and budget to create your ideal hair journey.",
    price: "Book a Consultation",
    href: "/booking",
    isAccent: true,
  },
];

export default function ServicesSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section ref={ref} className="bg-luxury-black py-36 px-6"><div className="page-container">
      <div className="page-container">
        <div className="text-center mb-20">
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-gold" />
            <span className="section-label">Our Services</span>
            <div className="w-8 h-px bg-gold" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="font-serif text-5xl md:text-6xl font-bold leading-tight">
            <span className="block text-luxury-light">Luxury Hair Solutions,</span>
            <span className="block gold-text italic">Tailored to Your Needs.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {services.map((service, i) => (
            <motion.div key={service.name} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: i * 0.15 }}>
              <Link href={service.href} className="block h-full">
                <div className={"luxury-card h-full p-8 flex flex-col gap-5 " + (service.isAccent ? "border-gold/40" : "")}>
                  <div className="w-12 h-12 border border-gold/30 flex items-center justify-center">
                    <service.icon size={20} className="text-gold" />
                  </div>
                  <div className="flex flex-col gap-3 flex-1">
                    <h3 className="font-serif text-lg text-luxury-light leading-snug">{service.name}</h3>
                    <p className="font-body font-light text-xs text-luxury-light/60 leading-relaxed flex-1">{service.description}</p>
                  </div>
                  <div className="gold-divider" />
                  <span className={"font-body text-xs tracking-[0.15em] uppercase " + (service.isAccent ? "text-gold" : "text-luxury-light/50")}>{service.price}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.6 }} className="text-center">
          <Link href="/services" className="btn-ghost">Explore All Services</Link>
        </motion.div>
      </div>
    </div></section>
  );
}











