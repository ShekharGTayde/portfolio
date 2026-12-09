import React, { useState } from "react";
import { motion as Motion } from "motion/react";
import { RotateCw } from "lucide-react";

const About = () => {
  const [flipped, setFlipped] = useState(false);

  return (
    <section
      id="about"
      className="relative min-h-screen w-full overflow-hidden border-t border-red-950/60 bg-[#0B0608] px-4 py-20 sm:px-8 flex flex-col justify-center"
    >
      <div
        className="pointer-events-none absolute top-1/2 left-1/4 -translate-y-1/2 h-96 w-96 rounded-full bg-red-900/18 blur-[130px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        {/* Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-14 text-center"
        >
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            Identity // Manifesto
          </p>
          <h1 className="font-display text-4xl sm:text-7xl md:text-8xl font-black tracking-[0.08em] text-[#F5EFEA]">
            ABOUT ME
          </h1>
          <div className="mx-auto mt-3 h-[2px] w-24 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
          <p className="mt-4 text-sm sm:text-base text-[#B5ACA6]">
            Allow me to introduce myself.
          </p>
        </Motion.div>

        {/* Content */}
        <div className="flex flex-col items-center justify-center gap-10 md:flex-row md:gap-12">
          {/* Interactive 3D Flip Dossier Card */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="perspective shrink-0"
          >
            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              aria-pressed={flipped}
              aria-label={
                flipped ? "Hide portrait card" : "Reveal Shekhar Tayde portrait"
              }
              className="group relative h-80 w-64 sm:h-96 sm:w-72 cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <Motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="preserve-3d relative h-full w-full"
              >
                {/* Front Face */}
                <div className="backface-hidden absolute inset-0 flex flex-col items-center justify-center rounded-2xl border border-red-800/60 bg-gradient-to-br from-[#1A0D10] via-[#10090B] to-[#2A0808] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.85)]">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-red-600/60 bg-red-950/70 text-red-400 transition-transform duration-300 group-hover:rotate-90">
                    <RotateCw className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="font-mono text-xs uppercase tracking-[0.25em] text-red-400">
                    Subject // 01
                  </p>
                  <p className="mt-2 font-display text-2xl font-bold tracking-wider text-[#F5EFEA]">
                    IT&apos;S ME
                  </p>
                  <span className="mt-4 rounded-full border border-red-900/60 bg-black/50 px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#B5ACA6]">
                    Click to Reveal
                  </span>
                </div>

                {/* Back Face */}
                <div
                  className="backface-hidden absolute inset-0 overflow-hidden rounded-2xl border-2 border-red-700/70 bg-[#080506] shadow-[0_20px_50px_rgba(153,27,27,0.35)]"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <img
                    src="/AIPhoto.png"
                    alt="Shekhar Tayde"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-red-950/20" />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3.5 text-left">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-red-400">
                      Shekhar Tayde
                    </p>
                  </div>
                </div>
              </Motion.div>
            </button>
          </Motion.div>

          {/* Bio Copy */}
          <Motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="max-w-2xl rounded-2xl border border-red-900/40 bg-[#120C0E]/90 p-6 sm:p-8 shadow-[0_18px_45px_rgba(0,0,0,0.7)]"
          >
            <div className="space-y-4 text-base leading-relaxed text-[#D4CBC6]">
              <p>
                I’m a{" "}
                <span className="font-semibold text-[#F5EFEA]">
                  Final-year Electronics and Computer Engineering student
                </span>{" "}
                with a strong passion for software development and modern web
                technologies. I enjoy building scalable, user-friendly
                applications and continuously exploring new tools to sharpen my
                skills.
              </p>

              <p>
                I specialize in the{" "}
                <span className="font-semibold text-red-400">MERN stack</span>{" "}
                (MongoDB, Express.js, React.js, Node.js) and have hands-on
                experience developing real-world projects, including full-stack
                applications and interactive user interfaces. I also actively
                contribute to open-source, including my work in{" "}
                <span className="font-semibold text-[#F5EFEA]">GSSoC</span> on the{" "}
                <span className="italic text-red-300">Pouranik</span> digital
                library project.
              </p>

              <p>
                Beyond coding, I value leadership and collaboration. I’ve served
                as a{" "}
                <span className="font-semibold text-[#F5EFEA]">
                  PR Lead at the Training &amp; Placement Cell
                </span>
                , where I handled communication, coordination, and outreach.
                Curious by nature and driven to learn, I aspire to grow into a{" "}
                <span className="font-semibold text-red-400">
                  Software Development Engineer
                </span>{" "}
                at a top tech company.
              </p>
            </div>
          </Motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
