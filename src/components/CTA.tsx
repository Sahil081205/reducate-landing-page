"use client";

import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section
      id="contact"
      className="relative py-36 bg-black text-white overflow-hidden"
    >

      {/* Background Glow */}
      <div className="absolute inset-0 flex justify-center items-center">

        <div className="w-[600px] h-[600px] bg-purple-600/20 blur-[140px] rounded-full"></div>

      </div>

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >

        <p className="text-purple-400 uppercase tracking-[0.3em] mb-6">
          Admissions Open 2026
        </p>

        <h2 className="text-5xl md:text-7xl font-bold leading-tight">

          Start Your Journey
          <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            {" "}Towards Success
          </span>

        </h2>

        <p className="mt-8 text-gray-400 text-xl leading-relaxed max-w-3xl mx-auto">
          Join thousands of students learning future technologies,
          building real-world projects and preparing for successful careers
          through practical education and mentorship.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-6 mt-12">

          <a href="#home">
            <button className="bg-gradient-to-r from-purple-600 to-cyan-500 px-10 py-5 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-purple-500/30">
              Apply Now
            </button>
          </a>

          <a href="#contact">
            <button className="border border-white/20 px-10 py-5 rounded-full hover:bg-white hover:text-black transition duration-300">
              Contact Us
            </button>
          </a>

        </div>

      </motion.div>

    </section>
  );
}