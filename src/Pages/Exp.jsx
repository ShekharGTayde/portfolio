import React, { useState } from "react";
import { motion as Motion } from "motion/react";

const experiences = [
  {
    code: "^01",
    role: "Software Developer (Open Source)",
    company: "Pouranik (GSSOC-2025)",
    duration: "June 2025",
    details:
      "Pouranik is a digital library platform aimed at providing easy access to educational and cultural resources. Contributed to the development and improvement of the Pouranik project as part of GSSoC.",
  },
  {
    code: "^02",
    role: "Public Relation Lead Intern",
    company: "Training & Placement Cell, MITS",
    duration: "June 2025 - Present",
    details:
      "Managed PR activities, coordinated events, and promoted the cell through communication channels. Coordinated with companies, student coordinators, and mentors for training sessions and recruitment drives.",
  },
];

const Exp = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="exp"
      className="relative w-full overflow-hidden bg-[#CECECC] pt-16 sm:pt-24 text-[#111111]"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8">
        {/* Top Swiss index strip */}
        <div className="mb-10 flex items-center justify-between border-b border-[#111111]/20 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#454543]">
          <span>^04 Experience</span>
          <span>Service &amp; Leadership</span>
          <span className="hidden sm:inline">Timeline</span>
        </div>

        {/* Interactive Swiss Table Rows (like SERVICES list in reference) */}
        <div className="border-b border-[#111111]/25">
          {experiences.map((exp, index) => {
            const isActive = activeIndex === index;
            return (
              <Motion.button
                key={exp.role}
                type="button"
                onMouseEnter={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className={`w-full border-t border-[#111111]/25 px-3 py-6 sm:px-6 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE0909] ${
                  isActive
                    ? "bg-[#AE0909] text-white"
                    : "bg-transparent text-[#111111] hover:bg-[#AE0909] hover:text-white"
                }`}
              >
                <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-12 md:items-center">
                  <div className="md:col-span-5 flex items-baseline gap-3">
                    <span
                      className={`font-mono text-[11px] font-semibold ${
                        isActive ? "text-white/80" : "text-[#990707]"
                      }`}
                    >
                      {exp.code}
                    </span>
                    <div>
                      <h3 className="font-display text-base sm:text-xl font-bold uppercase tracking-tight">
                        {exp.role}
                      </h3>
                      <p
                        className={`mt-1 font-mono text-xs uppercase tracking-wider ${
                          isActive ? "text-white/85" : "text-[#4A4A48]"
                        }`}
                      >
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`md:col-span-5 text-xs sm:text-sm leading-relaxed ${
                      isActive ? "text-white/90" : "text-[#3B3B39]"
                    }`}
                  >
                    {exp.details}
                  </p>

                  <div className="md:col-span-2 md:text-right font-mono text-xs font-semibold uppercase tracking-wider">
                    {exp.duration}
                  </div>
                </div>
              </Motion.button>
            );
          })}
        </div>
      </div>

      {/* Giant Edge-to-Edge Black Syncopate Wordmark (matching SERVICES) */}
      <div className="mt-12 w-full overflow-hidden px-2 sm:px-4">
        <h2 className="font-display w-full text-center text-[10.4vw] font-bold uppercase leading-[0.86] tracking-[-0.04em] text-[#111111] select-none">
          EXPERIENCE
        </h2>
      </div>
    </section>
  );
};

export default Exp;
