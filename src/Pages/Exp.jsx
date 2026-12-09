import React, { useRef } from "react";
import { motion as Motion, useScroll, useTransform } from "motion/react";

const experiences = [
  {
    role: "Software Developer (Open Source)",
    company: "Pouranik (GSSOC-2025)",
    duration: "June 2025",
    details:
      "Pouranik is a digital library platform aimed at providing easy access to educational and cultural resources. It allows users to browse, read, and contribute content digitally, making knowledge more accessible. Contributed to the development and improvement of the Pouranik project as part of GSSoC.",
  },
  {
    role: "Public Relation Lead Intern",
    company: "Training & Placement Cell, MITS",
    duration: "June 2025 - Present",
    details:
      "Managed PR activities, coordinated events, and promoted the cell through communication channels. Coordinated with companies, student coordinators, and mentors to ensure smooth communication and event execution. Promoted engagement and participation in training sessions, mock interviews, and recruitment drives.",
  },
];

const ExpItem = ({ exp, index }) => {
  return (
    <Motion.div
      initial={{ opacity: 0, x: 28 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="relative pl-10 sm:pl-14 pb-10 last:pb-0"
    >
      {/* Timeline Crimson Node */}
      <span
        className="absolute left-[7px] sm:left-[11px] top-7 z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 border-red-500 bg-[#060506] shadow-[0_0_12px_rgba(220,38,38,0.8)]"
        aria-hidden="true"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
      </span>

      {/* Horizontal connector */}
      <span
        className="absolute left-[23px] sm:left-[27px] top-[35px] h-[2px] w-4 sm:w-7 bg-gradient-to-r from-red-600 to-red-900/40"
        aria-hidden="true"
      />

      {/* Experience Dossier Card */}
      <article className="rounded-2xl border border-red-900/45 bg-[#120C0E] p-6 sm:p-8 shadow-[0_16px_40px_rgba(0,0,0,0.7)] transition-colors duration-200 hover:border-red-600/70">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="rounded border border-red-800/50 bg-red-950/60 px-3 py-1 font-mono text-xs font-medium uppercase tracking-[0.18em] text-red-300">
            {exp.duration}
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#8F8580]">
            Record // 0{index + 1}
          </span>
        </div>

        <h3 className="font-display text-xl sm:text-2xl font-bold tracking-wide text-[#F5EFEA]">
          {exp.role}
        </h3>

        <p className="mt-1.5 text-sm sm:text-base font-semibold text-red-400">
          {exp.company}
        </p>

        <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#C9C0BB]">
          {exp.details}
        </p>
      </article>
    </Motion.div>
  );
};

const Exp = () => {
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 70%"],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="exp"
      className="relative w-full overflow-hidden border-t border-red-950/60 bg-[#060506] px-4 py-20 sm:px-8"
    >
      <div className="relative z-10 mx-auto max-w-4xl">
        {/* Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-14 text-center"
        >
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            Service // Track Record
          </p>
          <h1 className="font-display text-4xl sm:text-7xl md:text-8xl font-black tracking-[0.08em] text-[#F5EFEA]">
            EXPERIENCE
          </h1>
          <div className="mx-auto mt-3 h-[2px] w-24 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
          <p className="mt-4 text-sm sm:text-base text-[#B5ACA6]">
            Early in experience. Strong in skills
          </p>
        </Motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Background Rail */}
          <div
            className="absolute left-[14px] sm:left-[18px] top-0 bottom-0 w-[2px] bg-red-950/70"
            aria-hidden="true"
          >
            <Motion.div
              style={{ scaleY: lineScaleY }}
              className="h-full w-full origin-top bg-gradient-to-b from-red-500 via-red-600 to-red-800 shadow-[0_0_12px_rgba(220,38,38,0.6)]"
            />
          </div>

          <div className="flex flex-col">
            {experiences.map((exp, i) => (
              <ExpItem key={exp.role} exp={exp} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Exp;
