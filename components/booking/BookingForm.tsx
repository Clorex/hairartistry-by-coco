"use client";
import { useState } from "react";

export default function BookingForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e:any) => {
    e.preventDefault();
    const formData = new FormData(e.target);

    await fetch("/api/booking", {
      method: "POST",
      body: JSON.stringify({
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        service: formData.get("service"),
        date: formData.get("date"),
        time: formData.get("time"),
      }),
      headers: { "Content-Type": "application/json" },
    });

    setSent(true);
  };

  return (
    <section className="px-6 pb-24"><div className="page-container">
      <div className="max-w-xl mx-auto">
        {sent ? (
          <div className="luxury-card p-8 text-center">
            <h2 className="font-serif text-2xl text-gold">
              Booking Submitted ?
            </h2>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <input name="name" placeholder="Full Name" required className="luxury-card p-4 bg-luxury-charcoal text-luxury-light" />
            <input name="email" type="email" placeholder="Email" required className="luxury-card p-4 bg-luxury-charcoal text-luxury-light" />
            <input name="phone" placeholder="Phone" required className="luxury-card p-4 bg-luxury-charcoal text-luxury-light" />
            <input name="service" placeholder="Service" required className="luxury-card p-4 bg-luxury-charcoal text-luxury-light" />
            <input name="date" type="date" required className="luxury-card p-4 bg-luxury-charcoal text-luxury-light" />
            <input name="time" type="time" required className="luxury-card p-4 bg-luxury-charcoal text-luxury-light" />
            <button type="submit" className="btn-gold">
              Submit Booking
            </button>
          </form>
        )}
      </div>
    </div></section>
  );
}











