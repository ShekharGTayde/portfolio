import React from "react";
import { motion as Motion } from "motion/react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaBootstrap,
} from "react-icons/fa";
import { SiExpress, SiMongodb, SiPostman } from "react-icons/si";
import { TbBrandThreejs, TbBrandCpp } from "react-icons/tb";
import { RiTailwindCssFill } from "react-icons/ri";

const skills = [
  { icon: <FaHtml5 />, name: "HTML5" },
  { icon: <FaCss3Alt />, name: "CSS3" },
  { icon: <FaJsSquare />, name: "JavaScript" },
  { icon: <TbBrandCpp />, name: "C++" },
  { icon: <FaReact />, name: "React" },
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <SiMongodb />, name: "MongoDB" },
  { icon: <SiExpress />, name: "Express.js" },
  { icon: <FaGitAlt />, name: "Git" },
  { icon: <FaGithub />, name: "GitHub" },
  { icon: <FaBootstrap />, name: "Bootstrap" },
  { icon: <RiTailwindCssFill />, name: "Tailwind CSS" },
  { icon: <TbBrandThreejs />, name: "Three.js" },
  { icon: <SiPostman />, name: "Postman" },
];

const SkillTile = ({ skill, hidden = false }) => (
  <div
    aria-hidden={hidden || undefined}
    className="group flex h-24 w-28 sm:h-28 sm:w-32 shrink-0 flex-col items-center justify-center border border-white/15 bg-[#121212] p-3 transition-colors duration-200 hover:border-[#AE0909] hover:bg-[#AE0909]"
  >
    <div className="text-3xl sm:text-4xl text-white transition-transform duration-200 group-hover:scale-105">
      {skill.icon}
    </div>
    <p className="mt-2 text-center font-mono text-[10px] font-medium uppercase tracking-wider text-white/85">
      {skill.name}
    </p>
  </div>
);

const Skills = () => {
  return (
    <section aria-label="Technical Skills" className="w-full overflow-hidden">
      {/* Concrete Grey Swiss Metrics + Bold Red Statement (matching top-right reference) */}
      <div className="bg-[#CECECC] px-5 py-16 sm:px-8 sm:py-20 text-[#111111]">
        <div className="mx-auto max-w-[1440px]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            {/* Left Swiss Stat Rows */}
            <div className="lg:col-span-5 border-b border-[#111111]/25">
              <div className="flex items-center justify-between border-t border-[#111111]/25 py-3">
                <span className="font-display text-2xl sm:text-3xl font-bold">
                  07+
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#454543]">
                  Deployed Projects
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#111111]/25 py-3">
                <span className="font-display text-2xl sm:text-3xl font-bold">
                  14+
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#454543]">
                  Core Technologies
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-[#111111]/25 py-3">
                <span className="font-display text-2xl sm:text-3xl font-bold">
                  8.31
                </span>
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#454543]">
                  Engineering CGPA
                </span>
              </div>
            </div>

            {/* Right Bold Red Statement + Chrome Badge */}
            <Motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-7 flex items-center justify-end gap-5 text-right"
            >
              <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase leading-[1.06] tracking-[-0.03em] text-[#AE0909]">
                Let&apos;s build
                <span className="block">something</span>
                <span className="block">truly bold</span>
              </h2>
              <span
                className="chrome-disc hidden sm:inline-block h-16 w-16 shrink-0 rounded-full"
                aria-hidden="true"
              />
            </Motion.div>
          </div>
        </div>
      </div>

      {/* Pitch Black Atmospheric Tech Stack Marquee Strip */}
      <div className="relative w-full bg-[#0B0B0B] py-12 text-white">
        <div className="mx-auto mb-6 flex max-w-[1440px] items-center justify-between px-5 sm:px-8 font-mono text-[11px] uppercase tracking-[0.22em] text-white/60">
          <span>^05 Tech Arsenal</span>
          <span>MERN · 3D · Cloud · AI</span>
        </div>

        <div className="relative w-full overflow-hidden">
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 sm:w-24 bg-gradient-to-r from-[#0B0B0B] to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 sm:w-24 bg-gradient-to-l from-[#0B0B0B] to-transparent"
            aria-hidden="true"
          />

          <div className="skill-marquee flex gap-4 px-4">
            {skills.map((skill) => (
              <SkillTile key={skill.name} skill={skill} />
            ))}
            {skills.map((skill) => (
              <SkillTile key={`${skill.name}-dup`} skill={skill} hidden />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
