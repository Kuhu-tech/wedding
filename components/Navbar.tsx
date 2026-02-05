"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Our Story", href: "#our-story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Events", href: "#events" },
  { label: "Wishes", href: "#wishes" },
];

export default function Navbar() {
  const handleNavClick = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rose-200/50 bg-white/90 backdrop-blur-md shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 overflow-x-auto px-4 py-3 sm:px-6">
        {/* Logo */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-1.5 text-base font-semibold text-rose-800 transition-colors hover:text-rose-600 sm:text-lg"
        >
          <span className="text-xl sm:text-2xl">🌸</span>
          <span className="hidden sm:inline">Wedding Celebration</span>
        </Link>

        {/* All nav items in top bar - visible on all screen sizes */}
        <div className="flex shrink-0 items-center gap-3 overflow-x-auto sm:gap-6 md:gap-8">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => handleNavClick(item.href)}
              className="whitespace-nowrap text-sm font-medium text-rose-900/90 transition-colors hover:text-rose-600"
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => handleNavClick("#rsvp")}
            className="shrink-0 rounded-full bg-gradient-to-r from-rose-300 to-rose-400 px-4 py-2 text-sm font-medium text-white shadow-md transition-all hover:shadow-lg hover:from-rose-400 hover:to-rose-500 sm:px-6 sm:py-2.5"
          >
            Sign Guestbook
          </button>
        </div>
      </nav>
    </header>
  );
}
