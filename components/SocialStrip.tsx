"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { Camera, Music2, MessageCircle, Mail, Phone } from "lucide-react";

const socials = [
  {
    icon: Camera,
    label: "Instagram",
    handle: "@hairartistrycoco",
    href: "https://instagram.com/hairartistrycoco",
    color: "hover:text-pink-400",
  },
  {
    icon: Music2,
    label: "TikTok",
    handle: "@hairartistrycoco",
    href: "https://tiktok.com/@hairartistrycoco",
    color: "hover:text-blue-400",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    handle: "[Your Number]",
    href: "https://wa.me/2348164497814",
    color: "hover:text-green-400",
  },
  {
    icon: Mail,
    label: "Email",
    handle: "[your@email.com]",
    href: "mailto:[your@email.com]",
    color: "hover:text-gold",
  },
  {
    icon: Phone,
    label: "Phone",
    handle: "[Phone Number]",
    href: "tel:2348164497814",
    color: "hover:text-gold",
  },
];

export default function SocialStrip() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section ref={ref} className="bg-luxury-black py-32 px-6"><div className="page-container">
      <div className="page-container">
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="flex items-center justify-center gap-4 mb-4"
          >
            <div className="w-8 h-px bg-gold" />
            <span className="section-label">Follow Coco's Journey</span>
            <div className="w-8 h-px bg-gold" />
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="font-body font-light text-luxury-light/50 text-xs tracking-wide max-w-sm mx-auto"
          >
            Tag us. Share your results. Show Coco your transformation. We love
            to celebrate our queens thriving.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {socials.map((social, i) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1 }}
              className={"luxury-card p-6 flex flex-col items-center gap-3 group text-center " + social.color}
            >
              <social.icon
                size={20}
                className="text-gold/60 group-hover:text-current transition-colors duration-300"
              />
              <div>
                <p className="font-body text-xs tracking-[0.15em] uppercase text-luxury-light/50 group-hover:text-current transition-colors duration-300 mb-1">
                  {social.label}
                </p>
                <p className="font-body text-[0.6rem] text-luxury-light/30">
                  {social.handle}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div></section>
  );
}











