"use client";

import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaTwitter,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-black text-white border-t border-white/10 overflow-hidden">

      {/* Glow */}
      <div className="absolute inset-0 flex justify-center">
        <div className="w-[500px] h-[300px] bg-purple-600/10 blur-[120px] rounded-full"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">

        <div className="grid md:grid-cols-4 gap-12">

          {/* Logo & About */}
          <div>

            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              ReduCate
            </h2>

            <p className="mt-6 text-gray-400 leading-relaxed">
              Modern education platform helping students build future-ready
              skills in technology, AI and development.
            </p>

          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Quick Links
            </h3>

            <div className="flex flex-col gap-4 text-gray-400">

              <a href="#home" className="hover:text-purple-400 transition">
                Home
              </a>

              <a href="#about" className="hover:text-purple-400 transition">
                About
              </a>

              <a href="#programs" className="hover:text-purple-400 transition">
                Programs
              </a>

              <a href="#testimonials" className="hover:text-purple-400 transition">
                Testimonials
              </a>

            </div>

          </div>

          {/* Programs */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Programs
            </h3>

            <div className="flex flex-col gap-4 text-gray-400">

              <p>Artificial Intelligence</p>
              <p>Full Stack Development</p>
              <p>UI / UX Design</p>
              <p>Data Science</p>

            </div>

          </div>

          {/* Socials */}
          <div>

            <h3 className="text-xl font-semibold mb-6">
              Connect
            </h3>

            <div className="flex gap-5 text-2xl">

              <a
                href="#"
                className="hover:text-purple-400 hover:scale-110 transition duration-300"
              >
                <FaInstagram />
              </a>

              <a
                href="#"
                className="hover:text-purple-400 hover:scale-110 transition duration-300"
              >
                <FaLinkedin />
              </a>

              <a
                href="#"
                className="hover:text-purple-400 hover:scale-110 transition duration-300"
              >
                <FaGithub />
              </a>

              <a
                href="#"
                className="hover:text-purple-400 hover:scale-110 transition duration-300"
              >
                <FaTwitter />
              </a>

            </div>

          </div>

        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 mt-16 pt-8 text-center text-gray-500">

          © 2026 ReduCate. All rights reserved.

        </div>

      </div>

    </footer>
  );
}