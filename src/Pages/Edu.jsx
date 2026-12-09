import React from "react";
import { motion as Motion } from "motion/react";
import { GraduationCap } from "lucide-react";
import educationImg from "../assets/education.jpg";

const educationList = [
  {
    degree: "Bachelor of Technology (B.TECH) - ECE",
    institution: "Maharashtra Institute of Technology",
    period: "2023 - 2027 | CSN, MH",
    description:
      "Currently pursuing B.Tech in Electronics & Computer Engineering, gaining a strong foundation in core electronics & CS disciplines.",
    score: "CGPA: 8.31",
    slicePos: "0% center",
  },
  {
    degree: "MERN Stack Web Development",
    institution: "Physics Wallah",
    period: "2022 - 2023",
    description:
      "Completed comprehensive MERN Stack training, building real-world projects with MongoDB, Express, React & Node.js.",
    score: "Full-Stack Track",
    slicePos: "50% center",
  },
  {
    degree: "12th HSC – Science Stream (Maharashtra State Board)",
    institution: "Vivekanand College",
    period: "2021 - 2022 | CSN, MH",
    description:
      "Completed Higher Secondary Certificate in Science stream with a strong foundation in Physics, Chemistry, and Mathematics.",
    score: "GPA: 75%",
    slicePos: "100% center",
  },
];

const Edu = () => {
  return (
    <section
      id="edu"
      className="relative w-full overflow-hidden bg-[#0A0607] px-4 py-20 sm:px-8"
    >
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-[680px] rounded-full bg-red-900/15 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-14 text-center"
        >
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            Foundation // Credentials
          </p>
          <h1 className="font-display text-4xl sm:text-7xl md:text-8xl font-black tracking-[0.08em] text-[#F5EFEA]">
            EDUCATION
          </h1>
          <div className="mx-auto mt-3 h-[2px] w-24 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
          <p className="mt-4 text-sm sm:text-base text-[#B5ACA6]">
            Building Knowledge Step by Step
          </p>
        </Motion.div>

        <div className="perspective grid grid-cols-1 gap-6 md:grid-cols-3">
          {educationList.map((edu, index) => (
            <Motion.article
              key={edu.degree}
              initial={{ opacity: 0, rotateX: 12, y: 28 }}
              whileInView={{ opacity: 1, rotateX: 0, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: index * 0.12,
                ease: "easeOut",
              }}
              className="group flex flex-col overflow-hidden rounded-2xl border border-red-900/45 bg-[#120C0E] shadow-[0_18px_45px_rgba(0,0,0,0.75)] transition-colors duration-200 hover:border-red-600/70"
            >
              {/* Crimson-noir sliced header visual */}
              <div className="relative h-28 w-full overflow-hidden border-b border-red-900/40 bg-[#080506]">
                <div
                  className="h-full w-full opacity-45 grayscale contrast-125 transition-transform duration-500 group-hover:scale-105"
                  style={{
                    backgroundImage: `url(${educationImg})`,
                    backgroundSize: "300% 100%",
                    backgroundPosition: edu.slicePos,
                    backgroundRepeat: "no-repeat",
                  }}
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#120C0E] via-red-950/45 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-3 left-5 flex items-center gap-2">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-red-700/60 bg-red-950/80 text-red-400">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-red-300">
                    0{index + 1}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold leading-snug text-[#F5EFEA]">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-red-400">
                    {edu.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#8F8580]">
                    {edu.period}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#C9C0BB]">
                    {edu.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-red-950/70 pt-4">
                  <span className="inline-block rounded-md border border-red-800/50 bg-red-950/50 px-3 py-1 font-mono text-xs font-semibold text-red-200">
                    {edu.score}
                  </span>
                </div>
              </div>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Edu;
