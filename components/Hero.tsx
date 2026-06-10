"use client";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="pt-[90px] bg-black">

      <div className="page-container">

        <div className="grid lg:grid-cols-2 items-center min-h-[700px]">

          {/* LEFT CONTENT */}
          <div className="space-y-6">

            <p className="section-label">
              Where Artistry Meets Transformation
            </p>

            <h1 className="font-serif text-6xl md:text-7xl leading-tight">
              Hair That
              <span className="gold-text italic block">
                Elevates
              </span>
              Every Version of You.
            </h1>

            <p className="text-white/60 max-w-md">
              Luxury hair craftsmanship by Coco.
              For women who refuse to settle.
            </p>

            <div className="flex gap-6 pt-4">
              <Link
                href="/booking"
                className="btn-gold"
              >
                Book Your Appointment
              </Link>

              <Link
                href="/gallery"
                className="btn-ghost"
              >
                Explore Gallery
              </Link>
            </div>

          </div>

          {/* RIGHT IMAGE */}
          <div className="flex justify-end">

            <img
              src="/images/hero-model.png"
              alt="Coco Model"
              className="max-h-[650px] w-auto object-contain"
            />

          </div>

        </div>

      </div>

    </section>
  );
}




