import React, { useState } from "react";
import { motion as Motion } from "motion/react";

const About = () => {
  const [flipped, setFlipped] = useState(false);

  return (
    <section
      id="about"
      className="relative min-h-screen w-full overflow-hidden bg-[#CECECC] px-5 py-20 sm:px-8 text-[#111111] flex flex-col justify-center"
    >
      <div className="mx-auto w-full max-w-[1440px]">
        {/* Top Swiss Margin Header */}
        <div className="mb-10 flex items-center justify-between border-b border-[#111111]/20 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#454543]">
          <span>^08 About</span>
          <span>Identity</span>
        </div>

        {/* Centered Name Headline (matching MAYA COLLINS layout) */}
        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-6"
        >
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase leading-[1.02] tracking-[-0.03em] text-[#111111]">
            SHEKHAR
            <span className="block">TAYDE</span>
          </h1>
        </Motion.div>

        {/* Center Portrait flanked by Red Swiss Micro-Copy (matching reference) */}
        <div className="relative grid grid-cols-1 items-center gap-8 md:grid-cols-12 my-4">
          {/* Left Red Micro Bio */}
          <Motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-4 space-y-4 text-xs sm:text-sm leading-relaxed text-[#990707] font-medium"
          >
            <p>
              I’m a{" "}
              <span className="font-bold text-[#111111]">
                Final-year Electronics and Computer Engineering student
              </span>{" "}
              with a strong passion for software development and modern web
              technologies. I enjoy building scalable, user-friendly
              applications and continuously exploring new tools to sharpen my
              skills.
            </p>
          </Motion.div>

          {/* Center Portrait Card (click to toggle monochrome editorial / color) */}
          <Motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="md:col-span-4 flex flex-col items-center perspective"
          >
            <button
              type="button"
              onClick={() => setFlipped((prev) => !prev)}
              aria-pressed={flipped}
              aria-label={
                flipped
                  ? "Switch portrait to editorial monochrome"
                  : "Flip portrait card"
              }
              className="group relative h-80 w-64 sm:h-96 sm:w-72 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE0909]"
            >
              <Motion.div
                animate={{ rotateY: flipped ? 180 : 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="preserve-3d relative h-full w-full"
              >
                {/* Front Face: Editorial Monochrome Portrait (matching Maya Collins) */}
                <div className="backface-hidden absolute inset-0 overflow-hidden border border-[#111111]/25 bg-[#B8B8B6]">
                  <img
                    src="/AIPhoto.png"
                    alt="Shekhar Tayde"
                    className="h-full w-full object-cover object-top grayscale contrast-125"
                  />
                  <span className="absolute top-3 right-3 bg-[#111111]/85 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-white">
                    Click to Flip
                  </span>
                </div>

                {/* Back Face: Full Color & Crimson Dossier */}
                <div
                  className="backface-hidden absolute inset-0 overflow-hidden border-2 border-[#AE0909] bg-[#0B0B0B]"
                  style={{ transform: "rotateY(180deg)" }}
                >
                  <img
                    src="/AIPhoto.png"
                    alt="Shekhar Tayde"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-[#AE0909]/95 px-3 py-2 text-left">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                      Shekhar Tayde // Full-Stack
                    </p>
                  </div>
                </div>
              </Motion.div>
            </button>
          </Motion.div>

          {/* Right Red Micro Bio */}
          <Motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="md:col-span-4 space-y-4 text-xs sm:text-sm leading-relaxed text-[#990707] font-medium md:text-right"
          >
            <p>
              I specialize in the{" "}
              <span className="font-bold text-[#111111]">MERN stack</span>{" "}
              (MongoDB, Express.js, React.js, Node.js) and actively contribute
              to open-source, including{" "}
              <span className="font-bold text-[#111111]">GSSoC</span> on the{" "}
              <span className="italic">Pouranik</span> digital library project.
            </p>
            <p>
              Beyond coding, I served as{" "}
              <span className="font-bold text-[#111111]">
                PR Lead at the Training &amp; Placement Cell
              </span>{" "}
              and aspire to grow into a Software Development Engineer at a top
              tech company.
            </p>
          </Motion.div>
        </div>

        {/* Bottom Centered Role Headline (matching CREATIVE DIRECTOR) */}
        <Motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 -mt-3 text-center"
        >
          <p className="font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase leading-[1.02] tracking-[-0.03em] text-[#111111]">
            FULL-STACK
            <span className="block">DEVELOPER</span>
          </p>
        </Motion.div>
      </div>
    </section>
  );
};

export default About;
