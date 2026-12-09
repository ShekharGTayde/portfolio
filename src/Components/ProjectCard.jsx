import React from "react";
import { motion as Motion } from "motion/react";
import { FaGithub } from "react-icons/fa";
import { ExternalLink } from "lucide-react";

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
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="group relative w-full max-w-5xl overflow-hidden rounded-2xl border border-red-900/40 bg-[#120C0E] shadow-[0_20px_50px_rgba(0,0,0,0.75)] transition-colors duration-200 hover:border-red-600/70"
    >
      {/* Subtle top crimson accent line */}
      <div
        className="h-[2px] w-full bg-gradient-to-r from-transparent via-red-600/80 to-transparent opacity-70 transition-opacity duration-200 group-hover:opacity-100"
        aria-hidden="true"
      />

      <div className="flex flex-col md:flex-row">
        {/* Framed Media Panel */}
        <div className="relative flex w-full shrink-0 items-center justify-center overflow-hidden border-b border-red-900/30 bg-[#080506] p-6 md:w-72 lg:w-80 md:border-b-0 md:border-r">
          <div className="absolute top-3 left-3 z-10 rounded border border-red-800/60 bg-red-950/80 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-red-300">
            File // {caseNumber}
          </div>

          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(153,27,27,0.18),transparent_70%)]" />

          <img
            src={image}
            alt={alt}
            loading="lazy"
            className="relative z-[1] max-h-52 w-full rounded-xl object-contain shadow-[0_12px_30px_rgba(0,0,0,0.85)] transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </div>

        {/* Details Panel */}
        <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[0.06em] text-[#F5EFEA]">
                {title}
              </h2>
            </div>

            {points.length > 0 && (
              <ul className="mb-5 space-y-2 text-sm sm:text-[15px] leading-relaxed text-[#C9C0BB]">
                {points.map((point, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-red-500"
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
              <div className="mb-5 flex flex-wrap gap-2">
                {tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-red-900/50 bg-red-950/45 px-2.5 py-1 font-mono text-[11px] font-medium uppercase tracking-wider text-red-200"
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-red-800/60 bg-[#1A1013] px-4 py-2 text-sm font-semibold text-[#F5EFEA] transition-colors duration-200 hover:border-red-500 hover:bg-red-950/70 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                >
                  <FaGithub className="h-4 w-4 text-red-400" aria-hidden="true" />
                  <span>Source Code</span>
                </a>
              )}

              {live && (
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${title} live deployment`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-red-600 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>Live Demo</span>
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
