import React from "react";
import { motion as Motion } from "motion/react";
import educationImg from "../assets/education.jpg";

const educationList = [
  {
    code: "^01",
    degree: "Bachelor of Technology (B.TECH) - ECE",
    institution: "Maharashtra Institute of Technology",
    period: "2023 - 2027 | CSN, MH",
    description:
      "Currently pursuing B.Tech in Electronics & Computer Engineering, gaining a strong foundation in core electronics & CS disciplines.",
    score: "CGPA: 8.31",
    slicePos: "0% center",
  },
  {
    code: "^02",
    degree: "MERN Stack Web Development",
    institution: "Physics Wallah",
    period: "2022 - 2023",
    description:
      "Completed comprehensive MERN Stack training, building real-world projects with MongoDB, Express, React & Node.js.",
    score: "Full-Stack Track",
    slicePos: "50% center",
  },
  {
    code: "^03",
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
      className="relative w-full overflow-hidden bg-[#CECECC] px-5 py-20 sm:px-8 text-[#111111]"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex items-center justify-between border-b border-[#111111]/20 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#454543]">
          <span>^06 Education</span>
          <span>Academic Foundation</span>
        </div>

        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
        >
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[-0.03em] text-[#111111]">
            EDUCATION
          </h1>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#990707]">
            Building Knowledge Step by Step
          </p>
        </Motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {educationList.map((edu, index) => (
            <Motion.article
              key={edu.degree}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group flex flex-col justify-between border border-[#111111]/20 bg-[#D8D8D6] transition-colors duration-200 hover:border-[#AE0909]"
            >
              <div>
                <div className="relative h-28 w-full overflow-hidden border-b border-[#111111]/20 bg-[#0B0B0B]">
                  <div
                    className="h-full w-full grayscale contrast-125 opacity-60 transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url(${educationImg})`,
                      backgroundSize: "300% 100%",
                      backgroundPosition: edu.slicePos,
                      backgroundRepeat: "no-repeat",
                    }}
                    aria-hidden="true"
                  />
                  <span className="absolute top-3 left-3 bg-[#AE0909] px-2.5 py-1 font-mono text-[11px] font-bold text-white">
                    {edu.code}
                  </span>
                </div>

                <div className="p-6">
                  <h3 className="font-display text-lg font-bold uppercase leading-snug tracking-tight text-[#111111]">
                    {edu.degree}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-[#990707]">
                    {edu.institution}
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#4A4A48]">
                    {edu.period}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-[#2C2C2A]">
                    {edu.description}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#111111]/15 px-6 py-4">
                <span className="inline-block bg-[#111111] px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-white">
                  {edu.score}
                </span>
              </div>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Edu;
