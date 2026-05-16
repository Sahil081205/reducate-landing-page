"use client";

import { motion } from "framer-motion";

const stats = [
  {
    number: "10K+",
    label: "Students Enrolled",
  },
  {
    number: "95%",
    label: "Placement Rate",
  },
  {
    number: "50+",
    label: "Professional Courses",
  },
  {
    number: "4.9",
    label: "Average Ratings",
  },
];

export default function Stats() {
  return (
    <section className="py-24 bg-black text-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {stats.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="bg-white/5 border border-white/10 backdrop-blur-lg rounded-3xl p-10 hover:scale-105 hover:border-purple-500/40 transition duration-300 text-center"
            >

              <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                {item.number}
              </h2>

              <p className="mt-4 text-gray-400">
                {item.label}
              </p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}