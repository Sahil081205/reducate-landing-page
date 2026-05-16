"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const images = [
  "/images/student1.jpg",
  "/images/student2.jpg",
  "/images/student3.jpg",
];

export default function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-black text-white overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.18),transparent_60%)]"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          
          {/* LEFT CONTENT */}
          <div>
            <p className="text-purple-400 uppercase tracking-[5px] text-sm mb-6">
              Future Of Education
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Learn Modern
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                Skills
              </span>
              <br />
              Build Your
              <br />
              Career
            </h1>

            <p className="text-gray-400 text-lg mt-8 max-w-xl leading-relaxed">
              Master Full Stack Development, Artificial Intelligence,
              UI/UX and Data Science with modern learning experiences.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">
              <a
                href="#programs"
                className="px-8 py-4 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-semibold shadow-[0_0_25px_rgba(168,85,247,0.5)] hover:scale-105 transition-all duration-300"
              >
                Explore Courses
              </a>

              <a
                href="#testimonials"
                className="px-8 py-4 rounded-full border border-gray-700 hover:border-cyan-400 transition-all duration-300"
              >
                Watch Demo
              </a>
            </div>
          </div>

          {/* RIGHT IMAGE SECTION */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-[520px] h-[700px] rounded-[40px] overflow-hidden border border-purple-500/20 shadow-[0_0_40px_rgba(168,85,247,0.25)]">
              
              <Image
                src={images[currentImage]}
                alt="Campus"
                fill
                className="object-cover transition-all duration-700"
                priority
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20"></div>

              {/* Top Badge */}
              <div className="absolute top-5 left-5 bg-black/70 backdrop-blur-md px-5 py-2 rounded-full text-sm border border-white/10">
                🚀 10K+ Students
              </div>

              {/* Bottom Badge */}
              <div className="absolute bottom-5 right-5 bg-black/70 backdrop-blur-md px-5 py-2 rounded-full text-sm border border-white/10">
                ⭐ 4.9 Ratings
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}