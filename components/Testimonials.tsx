"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Link from "next/link";

const testimonials = [
  { id: 1, text: "Coco transformed my hair in ways I did not think possible. Her attention to detail and genuine care made all the difference. I did not just walk out with a hairstyle, I walked out with confidence.", name: "Amara K.", service: "Premium Hair Installation", stars: 5 },
  { id: 2, text: "Worth every penny. Professional, timely, and absolutely flawless. Coco is an artist in the truest sense. I have never felt more beautiful in my life.", name: "Chidinma O.", service: "Bridal Styling", stars: 5 },
  { id: 3, text: "For my wedding day, I trusted Coco with one of the most important moments of my life. My hair looked and felt perfect all day. She is an artist, truly.", name: "Blessing A.", service: "Wedding Bridal Package", stars: 5 },
  { id: 4, text: "The custom wig Coco made for me is unreal. Everyone thinks it is my natural hair. The fit, the finish, the attention to my face shape, perfect every single detail.", name: "Ngozi E.", service: "Custom Wig Design", stars: 5 },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  const next = useCallback(() => { setCurrent((prev) => (prev + 1) % testimonials.length); }, []);
  const prev = () => { setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length); };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section ref={ref} className="bg-luxury-charcoal py-36 px-6"><div className="page-container">
      <div className="page-container">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} className="flex items-center justify-center gap-4 mb-4">
            <div className="w-8 h-px bg-gold" />
            <span className="section-label">Client Love & Trust</span>
            <div className="w-8 h-px bg-gold" />
          </motion.div>
          <motion.h2 initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.2 }} className="font-serif text-4xl md:text-5xl font-bold leading-tight">
            <span className="block text-luxury-light">Real Women.</span>
            <span className="block text-luxury-light">Real Transformations.</span>
            <span className="block gold-text italic">Real Confidence.</span>
          </motion.h2>
        </div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div key={current} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.5 }} className="luxury-card p-10 md:p-14 text-center relative">
              <Quote size={40} className="text-gold/20 mx-auto mb-6" fill="currentColor" />
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: testimonials[current].stars }).map((_, i) => (
                  <Star key={i} size={16} className="text-gold" fill="currentColor" />
                ))}
              </div>
              <p className="font-serif italic text-lg md:text-xl text-luxury-light/80 leading-relaxed max-w-2xl mx-auto mb-8">"{testimonials[current].text}"</p>
              <div className="gold-divider w-16 mx-auto mb-6" />
              <div>
                <p className="font-serif text-gold text-base font-semibold">- {testimonials[current].name}</p>
                <p className="font-body text-xs tracking-[0.2em] uppercase text-luxury-light/40 mt-1">{testimonials[current].service}</p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-10 mt-8">
            <button onClick={prev} className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all duration-300" aria-label="Previous">
              <ChevronLeft size={16} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button key={i} onClick={() => setCurrent(i)} className={"h-px transition-all duration-300 " + (i === current ? "w-8 bg-gold" : "w-2 bg-gold/30")} aria-label={"Testimonial " + (i + 1)} />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-luxury-black transition-all duration-300" aria-label="Next">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.6 }} className="text-center mt-12">
          <p className="font-body text-xs text-luxury-light/50 mb-4">Have you experienced Coco's work? We would love to hear from you.</p>
          <Link href="/testimonials" className="btn-ghost">Leave a Review</Link>
        </motion.div>
      </div>
    </div></section>
  );
}











