"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const facultyMembers = [
  {
    image: "/faculty/faculty1.jpg",
    name: "Dr. Rajesh Sharma",
    role: "AI & Machine Learning Expert",
  },
  {
    image: "/faculty/faculty2.jpg",
    name: "Prof. Ram Mishra",
    role: "UI/UX Design Mentor",
  },
  {
    image: "/faculty/faculty3.jpg",
    name: "Dr. Amit Verma",
    role: "Full Stack Development",
  },
  {
    image: "/faculty/faculty4.jpg",
    name: "Prof.  GauravKapoor",
    role: "Data Science Specialist",
  },
];

export default function Faculty() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const slider = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % facultyMembers.length);
    }, 3000);

    return () => clearInterval(slider);
  }, []);

  const getVisibleCards = () => {
    const prev =
      (activeIndex - 1 + facultyMembers.length) % facultyMembers.length;

    const next = (activeIndex + 1) % facultyMembers.length;

    return {
      prev: facultyMembers[prev],
      active: facultyMembers[activeIndex],
      next: facultyMembers[next],
    };
  };

  const { prev, active, next } = getVisibleCards();

  return (
    <section
      id="faculty"
      className="bg-black text-white py-28 overflow-hidden relative"
    >
      {/* Background Glow */}
      <div className="absolute top-0 left-1/3 w-[400px] h-[400px] bg-purple-700/10 blur-[120px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="text-center mb-20">
          <p className="text-purple-400 uppercase tracking-[4px] mb-4 text-sm font-semibold">
            Our Mentors
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">
            Meet Our Faculty
          </h2>
        </div>

        {/* Faculty Slider */}
        <div className="flex items-center justify-center gap-6 lg:gap-12">

          {/* LEFT CARD */}
          <div className="hidden md:block opacity-40 scale-90 transition-all duration-500">
            <FacultyCard member={prev} small />
          </div>

          {/* CENTER ACTIVE CARD */}
          <div className="scale-100 md:scale-110 z-10 transition-all duration-500">
            <FacultyCard member={active} />
          </div>

          {/* RIGHT CARD */}
          <div className="hidden md:block opacity-40 scale-90 transition-all duration-500">
            <FacultyCard member={next} small />
          </div>
        </div>
      </div>
    </section>
  );
}

function FacultyCard({
  member,
  small,
}: {
  member: {
    image: string;
    name: string;
    role: string;
  };
  small?: boolean;
}) {
  return (
    <div
      className={`bg-[#0d0d0d] border border-purple-500/10 rounded-[30px] overflow-hidden shadow-[0_0_40px_rgba(168,85,247,0.15)] hover:scale-105 transition duration-500 ${
        small
          ? "w-[260px]"
          : "w-[320px] md:w-[380px]"
      }`}
    >
      <div className={`relative ${small ? "h-[320px]" : "h-[420px]"}`}>
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-6 text-center">
        <h3 className="text-2xl font-bold mb-2">
          {member.name}
        </h3>

        <p className="text-purple-400 text-sm">
          {member.role}
        </p>
      </div>
    </div>
  );
}