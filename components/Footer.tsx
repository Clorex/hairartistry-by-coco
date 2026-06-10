"use client";

import Link from "next/link";
import {
  FaInstagram,
  FaTiktok,
  FaWhatsapp,
  FaEnvelope,
  FaPhone
} from "react-icons/fa";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Coco", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Services", href: "/services" },
  { label: "Training", href: "/training" },
  { label: "Book Now", href: "/booking" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Cookie Policy", href: "/cookies" },
];

const socials = [
  {
    icon: FaInstagram,
    href: "https://instagram.com/hairartistrybycoco",
    label: "Instagram",
  },
  {
    icon: FaTiktok,
    href: "https://tiktok.com/@hairartistrybycoco",
    label: "TikTok",
  },
  {
    icon: FaWhatsapp,
    href: "https://wa.me/2348164497814",
    label: "WhatsApp",
  },
  {
    icon: FaEnvelope,
    href: "mailto:hairartistrybycoco@gmail.com",
    label: "Email",
  },
  {
    icon: FaPhone,
    href: "tel:+2348164497814",
    label: "Call",
  },
];

export default function Footer() {
  return (
    <footer className="bg-luxury-charcoal border-t border-gold/10">
      <div className="gold-divider" />
      <div className="page-container py-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-4">
              <span className="font-script text-3xl text-gold block">HairArtistry</span>
              <span className="font-body text-[0.55rem] tracking-[0.3em] text-gold-light uppercase">by Coco</span>
            </Link>
            <p className="font-body font-light text-luxury-light/50 text-xs leading-relaxed mb-6">
              Premium Hair Artistry. Luxury Experience.
            </p>
            <div className="flex gap-4 flex-wrap items-center">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label} title={social.label}
                  className="w-8 h-8 border border-gold/20 flex items-center justify-center text-gold/50 hover:border-gold hover:text-gold transition-all duration-300"
                >
                  <social.icon size={14} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="section-label mb-6">Navigate</h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-xs text-luxury-light/50 hover:text-gold transition-colors duration-300 tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="section-label mb-6">Legal</h4>
            <ul className="flex flex-col gap-3">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-xs text-luxury-light/50 hover:text-gold transition-colors duration-300 tracking-wide"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="section-label mb-6">Business Hours</h4>
            <ul className="flex flex-col gap-2 mb-6">
              {[
                { day: "Monday - Friday", time: "[8 am - 8 pm]" },
                { day: "Saturday", time: "[10 am - 8 pm]" },
                { day: "Sunday", time: "By appointment only" },
              ].map((item) => (
                <li key={item.day} className="flex flex-col">
                  <span className="font-body text-[0.6rem] tracking-[0.15em] uppercase text-gold/60">
                    {item.day}
                  </span>
                  <span className="font-body text-xs text-luxury-light/50">
                    {item.time}
                  </span>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2">
              <a
                href="https://wa.me/2348164497814"
                className="font-body text-xs text-luxury-light/50 hover:text-gold transition-colors duration-300 flex items-center gap-2"
              >
                <FaWhatsapp size={12} className="text-gold/40" />
                WhatsApp Us
              </a>
              <a
                href="mailto:hairartistrybycoco@gmail.com"
                className="font-body text-xs text-luxury-light/50 hover:text-gold transition-colors duration-300 flex items-center gap-2"
              >
                <FaEnvelope size={12} className="text-gold/40" />
                Email Us
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-gold/10 py-6 px-6">
        <div className="page-container flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-[0.6rem] text-luxury-light/30 tracking-[0.15em]">
             © 2026 HairArtistry By Coco. All rights reserved.
          </p>
          <p className="font-body text-[0.6rem] text-gold/40 tracking-[0.15em]">
            Crafted with precision and love.
          </p>
        </div>
      </div>
    </footer>
  );
}













