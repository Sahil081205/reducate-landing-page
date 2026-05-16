"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about"
      className="py-32 bg-gradient-to-b from-black to-slate-950 text-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">

        {/* IMAGE SIDE */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="relative"
        >

          {/* Glow */}
          <div className="absolute inset-0 bg-purple-500/20 blur-[120px] rounded-full"></div>

          <img
            src="/images/student1.jpg"
            alt="students"
            className="relative z-10 rounded-3xl shadow-2xl border border-white/10 w-full h-[500px] object-cover"
          />

        </motion.div>

        {/* TEXT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >

          <p className="text-purple-400 uppercase tracking-widest mb-4">
            About Our Campus
          </p>

          <h2 className="text-5xl font-bold leading-tight mb-8">
            Building Future Innovators Through Modern Education
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            Our platform combines modern technology, industry mentorship,
            practical learning and innovative experiences to help students
            build successful careers in future technologies.
          </p>

          <div className="space-y-6">

            <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-purple-500 rounded-full"></div>
              <p className="text-lg">
                Industry-focused curriculum
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-cyan-500 rounded-full"></div>
              <p className="text-lg">
                Hands-on practical projects
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
              <p className="text-lg">
                Career mentorship & placement support
              </p>
            </div>

          </div>

          {/* BUTTON */}
          <a
            href="#home"
            className="inline-block mt-10 bg-gradient-to-r from-purple-600 to-cyan-500 px-8 py-4 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg shadow-purple-500/30"
          >
            Explore Campus
          </a>

        </motion.div>

      </div>
    </section>
  );
}