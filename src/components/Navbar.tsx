"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-xl border-b border-white/10">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between text-white">

        {/* Logo */}
        <a
          href="#home"
          className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"
        >
          ReduCate
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-10 text-sm font-medium">

          <a
            href="#home"
            className="hover:text-purple-400 transition duration-300"
          >
            Home
          </a>

          <a
            href="#about"
            className="hover:text-purple-400 transition duration-300"
          >
            About
          </a>

          <a
            href="#programs"
            className="hover:text-purple-400 transition duration-300"
          >
            Programs
          </a>

          <a
            href="#testimonials"
            className="hover:text-purple-400 transition duration-300"
          >
            Testimonials
          </a>

          <a href="#contact">
            <button className="bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-purple-500/30">
              Get Started
            </button>
          </a>

        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>

      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-black/95 backdrop-blur-xl border-t border-white/10 px-6 py-8 flex flex-col gap-6 text-white text-lg">

          <a
            href="#home"
            onClick={() => setOpen(false)}
            className="hover:text-purple-400 transition"
          >
            Home
          </a>

          <a
            href="#about"
            onClick={() => setOpen(false)}
            className="hover:text-purple-400 transition"
          >
            About
          </a>

          <a
            href="#programs"
            onClick={() => setOpen(false)}
            className="hover:text-purple-400 transition"
          >
            Programs
          </a>

          <a
            href="#testimonials"
            onClick={() => setOpen(false)}
            className="hover:text-purple-400 transition"
          >
            Testimonials
          </a>

          <a
            href="#contact"
            onClick={() => setOpen(false)}
          >
            <button className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 px-6 py-3 rounded-full font-semibold">
              Get Started
            </button>
          </a>

        </div>
      )}

    </nav>
  );
}