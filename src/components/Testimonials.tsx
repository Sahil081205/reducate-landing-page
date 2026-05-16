"use client";

import { motion } from "framer-motion";

const testimonials = [
 {
  name: "Aarav Patel",
  role: "Full Stack Developer",
  image:
    "https://randomuser.me/api/portraits/men/11.jpg",
  review:
    "The hands-on projects and mentorship helped me improve my frontend and backend development skills significantly.",
},
  {
    name: "Sneha Kapoor",
    role: "UI/UX Designer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80",
    review:
      "Amazing learning experience with modern design systems and practical UI/UX projects throughout the course.",
  },
  {
    name: "Rohan Mehta",
    role: "AI & ML Student",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80",
    review:
      "The AI curriculum and practical implementation sessions made complex concepts much easier to understand.",
  },
  {
    name: "Priyanshi Verma",
    role: "Data Science Student",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&auto=format&fit=crop&q=80",
    review:
      "Industry-level mentorship and real-world datasets helped me gain confidence in analytics and visualization.",
  },
  {
    name: "Aditya Sharma",
    role: "Software Engineer",
    image:
      "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=300&auto=format&fit=crop&q=80",
    review:
      "The placement guidance and interview preparation sessions were extremely valuable for my career growth.",
  },
  {
    name: "Ananya Iyer",
    role: "Frontend Developer",
    image:
      "https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?w=300&auto=format&fit=crop&q=80",
    review:
      "I loved the modern teaching style, interactive sessions and project-based learning approach.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials"className="pt-40 pb-32 bg-black text-white overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >

          <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
            Testimonials
          </p>

          <h2 className="text-5xl md:text-6xl font-bold">
            What Our Students Say
          </h2>

        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {testimonials.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/[0.03] backdrop-blur-xl p-8 hover:border-purple-500/40 hover:scale-[1.02] transition duration-300"
            >

              {/* Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-cyan-500/10 opacity-0 group-hover:opacity-100 transition duration-500"></div>

              <div className="relative z-10">

                {/* Profile */}
                <div className="flex items-center gap-4 mb-6">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-purple-500"
                  />

                  <div>
                    <h3 className="text-2xl font-semibold">
                      {item.name}
                    </h3>

                    <p className="text-gray-400">
                      {item.role}
                    </p>
                  </div>

                </div>

                {/* Review */}
                <p className="text-gray-300 leading-relaxed text-lg">
                  “{item.review}”
                </p>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}