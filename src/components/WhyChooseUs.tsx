"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "Industry Mentors",
    desc: "Learn directly from professionals working in top companies.",
  },
  {
    title: "Modern Curriculum",
    desc: "AI, Full Stack, UI/UX and future technologies.",
  },
  {
    title: "Placement Support",
    desc: "Get career guidance and interview preparation.",
  },
  {
    title: "Hands-on Projects",
    desc: "Build real-world projects and strengthen your portfolio.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 bg-black text-white">

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="text-purple-400 uppercase tracking-widest mb-4">
            Why Choose Us
          </p>

          <h2 className="text-5xl font-bold">
            A Modern Learning Experience
          </h2>

        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">

          {features.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="group bg-white/5 border border-white/10 rounded-3xl p-10 hover:border-purple-500/40 transition duration-300 relative overflow-hidden"
            >

              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <div className="relative z-10">

                <h3 className="text-3xl font-semibold mb-6">
                  {item.title}
                </h3>

                <p className="text-gray-400 text-lg leading-relaxed">
                  {item.desc}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}