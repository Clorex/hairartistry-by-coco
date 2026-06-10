"use client";
import { useState } from "react";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  return (
    <section className="px-6 pb-24"><div className="page-container">
      <div className="max-w-xl mx-auto">

        {sent ? (
          <div className="luxury-card p-8 text-center">
            <h2 className="font-serif text-2xl text-gold">
              Message Sent ?
            </h2>
            <p className="font-body text-sm text-luxury-light/60 mt-4">
              Coco will get back to you shortly.
            </p>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="flex flex-col gap-4"
          >
            <input
              type="text"
              placeholder="Full Name"
              required
              className="luxury-card p-4 bg-luxury-charcoal text-luxury-light text-xs"
            />
            <input
              type="email"
              placeholder="Email Address"
              required
              className="luxury-card p-4 bg-luxury-charcoal text-luxury-light text-xs"
            />
            <textarea
              placeholder="Your Message"
              rows={5}
              required
              className="luxury-card p-4 bg-luxury-charcoal text-luxury-light text-xs resize-none"
            />
            <button type="submit" className="btn-gold">
              Send Message
            </button>
          </form>
        )}

      </div>
    </div></section>
  );
}











