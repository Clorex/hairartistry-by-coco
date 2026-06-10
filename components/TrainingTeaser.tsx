"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Link from "next/link";
import { Lock, Play, Star, Users } from "lucide-react";

const features = [
  "Step-by-step professional training videos",
  "Exclusive techniques from Coco's portfolio",
  "Lifetime access on your device",
  "Limited enrollment - for serious students only",
];

export default function TrainingTeaser() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="relative py-36 px-6 overflow-hidden"><div className="page-container">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/training-bg.jpg')" }} />
        <div className="absolute inset-0 bg-luxury-black/90" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>

      <div className="relative z-10 page-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6 }} className="flex items-center gap-4 mb-6">
              <div className="w-8 h-px bg-gold" />
              <span className="section-label">Coco's Master Class</span>
            </motion.div>
            <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="block text-luxury-light">Learn Professional</span>
              <span className="block text-luxury-light">Hair Artistry</span>
              <span className="block gold-text italic">from the Expert.</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.4 }} className="font-body font-light text-luxury-light/70 text-sm leading-loose mb-8">
              Coco's exclusive training platform gives serious students access to professional-level hair education, step-by-step techniques, industry secrets, and the knowledge she has refined over years of practice.
            </motion.p>
            <motion.ul initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.5 }} className="flex flex-col gap-3 mb-10">
              {features.map((feature, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-gold text-xs mt-1">?</span>
                  <span className="font-body text-xs text-luxury-light/70 tracking-wide leading-relaxed">{feature}</span>
                </li>
              ))}
            </motion.ul>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.6 }} className="flex flex-col sm:flex-row gap-4 mb-6">
              <Link href="/training" className="btn-gold text-center">Explore Master Class</Link>
              <Link href="/contact" className="btn-ghost text-center">Inquire About Enrollment</Link>
            </motion.div>
            <motion.p initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ duration: 0.6, delay: 0.7 }} className="font-body text-[0.65rem] text-luxury-light/40 tracking-[0.1em]">
              Training access by invitation code only. Contact Coco directly to enrol.
            </motion.p>
          </div>

          <motion.div initial={{ opacity: 0, x: 60 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.9, delay: 0.3 }} className="relative">
            <div className="flex flex-col gap-4">
              {[
                { num: "01", title: "Foundation Mastery", duration: "45 min" },
                { num: "02", title: "Advanced Installation Techniques", duration: "1h 20 min" },
                { num: "03", title: "Bridal & Special Occasion Design", duration: "55 min" },
              ].map((module) => (
                <div key={module.num} className="luxury-card p-5 flex items-center gap-5 relative overflow-hidden">
                  <div className="absolute inset-0 locked-overlay flex items-center justify-end pr-5">
                    <Lock size={16} className="text-gold/60" />
                  </div>
                  <div className="relative z-10 flex items-center gap-5 w-full">
                    <div className="w-10 h-10 rounded-full border border-gold/30 flex items-center justify-center shrink-0">
                      <Play size={12} className="text-gold/40 ml-0.5" fill="currentColor" />
                    </div>
                    <div className="flex-1 filter blur-[2px]">
                      <span className="section-label text-[0.55rem] block mb-1">Module {module.num}</span>
                      <span className="font-serif text-sm text-luxury-light/80">{module.title}</span>
                    </div>
                    <span className="font-body text-[0.6rem] text-luxury-light/30 filter blur-sm">{module.duration}</span>
                  </div>
                </div>
              ))}
              <div className="text-center py-3">
                <span className="font-body text-xs text-luxury-light/30 tracking-widest">+ 3 More Modules Await</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6">
              {[
                { icon: Play, value: "6+", label: "Modules" },
                { icon: Users, value: "50+", label: "Students" },
                { icon: Star, value: "5?", label: "Rated" },
              ].map((stat) => (
                <div key={stat.label} className="luxury-card p-4 text-center flex flex-col items-center gap-2">
                  <stat.icon size={16} className="text-gold" />
                  <span className="font-serif text-xl text-gold font-bold">{stat.value}</span>
                  <span className="font-body text-[0.55rem] tracking-widest uppercase text-luxury-light/40">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div></section>
  );
}











