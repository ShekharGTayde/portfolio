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
    className="group flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 flex-col items-center justify-center rounded-xl border border-red-900/45 bg-[#150E10] p-3 shadow-[0_10px_25px_rgba(0,0,0,0.65)] transition-colors duration-200 hover:border-red-500 hover:bg-[#1E1115]"
  >
    <div className="text-3xl sm:text-4xl text-red-500 transition-colors duration-200 group-hover:text-red-400">
      {skill.icon}
    </div>
    <p className="mt-2 text-center font-mono text-[11px] font-medium tracking-wide text-[#E7E0DC]">
      {skill.name}
    </p>
  </div>
);

const Skills = () => {
  return (
    <section
      aria-label="Technical Skills"
      className="relative w-full overflow-hidden border-y border-red-900/50 bg-[#0D0709] py-14"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(127,29,29,0.16),transparent_65%)]"
        aria-hidden="true"
      />

      <Motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 mb-8 px-4 text-center"
      >
        <p className="mb-1.5 font-mono text-xs uppercase tracking-[0.28em] text-red-500">
          Arsenal // Tech Stack
        </p>
        <h2 className="font-display text-3xl sm:text-5xl font-black tracking-[0.08em] text-[#F5EFEA]">
          SKILLS
        </h2>
        <p className="mt-2 text-sm text-[#B5ACA6]">
          Technologies Powering My Projects
        </p>
      </Motion.div>

      <div className="relative z-10 w-full overflow-hidden">
        {/* Edge Fade Masks */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 z-20 w-12 sm:w-24 bg-gradient-to-r from-[#0D0709] to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 z-20 w-12 sm:w-24 bg-gradient-to-l from-[#0D0709] to-transparent"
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
    </section>
  );
};

export default Skills;
