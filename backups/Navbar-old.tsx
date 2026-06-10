"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import clsx from "clsx";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Gallery", href: "/gallery" },
  { label: "Training", href: "/training" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          scrolled ? "bg-luxury-black/95 backdrop-blur-md border-b border-gold/10 py-3" : "bg-transparent py-6"
        )}
      >
        <div className="page-container flex items-center justify-between">
          <Link href="/" className="flex flex-col items-start group">
            <span className="font-script text-2xl text-gold leading-none">HairArtistry</span>
            <span className="font-body text-[0.6rem] tracking-[0.3em] text-gold-light uppercase">by Coco</span>
          </Link>

          <div className="hidden lg:flex items-center gap-12">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-xs tracking-[0.2em] uppercase text-luxury-light/70 hover:text-gold transition-colors duration-300 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-gold group-hover:w-full transition-all duration-300" />
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <Link href="/login" className="font-body text-xs tracking-[0.2em] uppercase text-luxury-light/70 hover:text-gold transition-colors duration-300">
              Login
            </Link>
            <Link href="/booking" className="btn-gold text-[0.65rem]">Book Now</Link>
          </div>

          <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden text-gold p-2" aria-label="Toggle menu">
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-luxury-black flex flex-col items-center justify-center gap-12"
          >
            <div className="gold-divider w-24 mb-4" />
            {navLinks.map((link, i) => (
              <motion.div key={link.href} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                <Link href={link.href} onClick={() => setMenuOpen(false)} className="font-serif text-3xl text-luxury-light hover:text-gold transition-colors duration-300">
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <div className="gold-divider w-24 mt-4" />
            <div className="flex flex-col items-center gap-4 mt-4">
              <Link href="/login" onClick={() => setMenuOpen(false)} className="font-body text-xs tracking-[0.25em] uppercase text-gold">Login</Link>
              <Link href="/booking" onClick={() => setMenuOpen(false)} className="btn-gold">Book Now</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}











