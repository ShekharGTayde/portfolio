import React from "react";
import { motion as Motion } from "motion/react";
import { FaGithub } from "react-icons/fa";
import { ArrowUpRight } from "lucide-react";

const ProjectCard = ({
  index,
  title,
  image,
  alt,
  points = [],
  tech = [],
  github,
  live,
}) => {
  const caseNumber = String(index + 1).padStart(2, "0");

  return (
    <Motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      className="group w-full border border-white/15 bg-[#0B0B0B] text-white transition-colors duration-200 hover:border-white/50"
    >
      <div className="flex flex-col md:flex-row">
        {/* Dark Framed Media Panel */}
        <div className="relative flex w-full shrink-0 items-center justify-center overflow-hidden border-b border-white/15 bg-[#060606] p-6 md:w-72 lg:w-80 md:border-b-0 md:border-r">
          <span className="absolute top-3 left-3 z-10 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-white/70">
            ^{caseNumber}
          </span>

          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="relative z-[1] max-h-52 w-full object-contain transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-white/15 pb-3">
              <h2 className="font-display text-xl sm:text-2xl font-bold uppercase tracking-[-0.02em] text-white">
                {title}
              </h2>
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E54848]">
                Case // {caseNumber}
              </span>
            </div>

            {points.length > 0 && (
              <ul className="mb-5 space-y-2 text-sm leading-relaxed text-[#D4D4D2]">
                {points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 bg-[#AE0909]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="pt-2">
            {tech.length > 0 && (
              <div className="mb-5 flex flex-wrap gap-1.5">
                {tech.map((item) => (
                  <span
                    key={item}
                    className="border border-white/20 bg-white/5 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white/85"
                  >
                    {item}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              {github && (
                <a
                  href={github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} GitHub repository`}
                  className="inline-flex min-h-[44px] items-center gap-2 border border-white/30 bg-transparent px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-white hover:text-[#0B0B0B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <FaGithub className="h-4 w-4" aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              )}

              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} live deployment`}
                  className="inline-flex min-h-[44px] items-center gap-2 bg-[#AE0909] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#D10D0D] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </Motion.article>
  );
};

export default ProjectCard;
