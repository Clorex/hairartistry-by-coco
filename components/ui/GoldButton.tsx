"use client";

import Link from "next/link";
import clsx from "clsx";

interface GoldButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "gold" | "ghost";
  className?: string;
  type?: "button" | "submit";
}

export default function GoldButton({ href, onClick, children, variant = "gold", className, type = "button" }: GoldButtonProps) {
  const classes = clsx(variant === "gold" ? "btn-gold" : "btn-ghost", className);
  if (href) return <Link href={href} className={classes}>{children}</Link>;
  return <button type={type} onClick={onClick} className={classes}>{children}</button>;
}











