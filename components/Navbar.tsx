"use client";

import Link from "next/link";
import { Menu,X } from "lucide-react";
import { useState } from "react";
import AuthNav from "@/components/AuthNav";

export default function Navbar() {

  const [open,setOpen] =
    useState(false);

  return (
    <>
      <nav
        className="
        fixed
        top-0
        left-0
        right-0
        z-50
        bg-black/95
        backdrop-blur
        border-b
        border-gold/20
        "
      >
        <div
          className="
          site-container
          h-[72px]
          flex
          items-center
          justify-between
          "
        >

          <Link
            href="/"
            className="
            font-serif
            text-sm
            md:text-lg
            tracking-[.35em]
            text-white
            "
          >
            HAIR ARTISTRY BY COCO
          </Link>

          <div
            className="
            hidden
            md:flex
            items-center
            gap-8
            text-[12px]
            tracking-[.18em]
            uppercase
            "
          >
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
            <Link href="/services">Services</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/training">Training</Link>
            <Link href="/contact">Contact</Link>

            <AuthNav />
          </div>

          <button
            onClick={() =>
              setOpen(!open)
            }
            className="
            md:hidden
            text-white
            "
          >
            {open ? <X/> : <Menu/>}
          </button>

        </div>
      </nav>

      {open && (

        <div
          className="
          fixed
          inset-0
          z-40
          bg-black
          flex
          flex-col
          items-center
          justify-center
          gap-8
          "
        >

          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/services">Services</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/training">Training</Link>
          <Link href="/contact">Contact</Link>

          <AuthNav />

        </div>

      )}
    </>
  );
}




