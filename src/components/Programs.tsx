"use client";

import { motion } from "framer-motion";
import {
  FaRobot,
  FaCode,
  FaPalette,
  FaChartLine,
} from "react-icons/fa";

const programs = [
  {
    icon: <FaRobot size={40} />,
    title: "Artificial Intelligence",
    desc: "Build modern AI-powered applications and future-ready solutions.",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    icon: <FaCode size={40} />,
    title: "Full Stack Development",
    desc: "Master React, Next.js, Node.js and scalable web development.",
    gradient: "from-cyan-500 to-blue-500",
  },
  {
    icon: <FaPalette size={40} />,
    title: "UI / UX Design",
    desc: "Create modern user experiences with beautiful interfaces.",
    gradient: "from-orange-500 to-red-500",
  },
  {
    icon: <FaChartLine size={40} />,
    title: "Data Science",
    desc: "Analyze data and build intelligent business insights.",
    gradient: "from-green-500 to-emerald-500",
  },
];

export default function Programs() {
  return (
<section id="programs" className="py-28 bg-black text-white">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="text-purple-400 uppercase tracking-widest mb-4">
            Our Programs
          </p>

          <h2 className="text-5xl font-bold">
            Explore Future Technologies
          </h2>

        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {programs.map((program, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.2,
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-lg p-8 hover:scale-105 transition duration-300"
            >

              {/* Gradient Glow */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-500 bg-gradient-to-br ${program.gradient}`}></div>

              <div className="relative z-10">

                <div className={`w-20 h-20 rounded-2xl flex items-center justify-center bg-gradient-to-br ${program.gradient} mb-8 shadow-lg`}>
                  {program.icon}
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {program.title}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  {program.desc}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}