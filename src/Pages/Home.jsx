import React from "react";
import { motion as Motion } from "motion/react";
import CharacterAnimation from "../Components/CharacterAnimation.jsx";
import Navbar from "../Components/Navbar.jsx";

const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-dvh w-full overflow-hidden bg-[#AE0909] text-white flex flex-col justify-between"
    >
      {/* Subtle dark atmospheric center aura behind 3D character */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(11,11,11,0.58)_0%,rgba(120,6,6,0.18)_45%,rgba(174,9,9,0)_78%)]"
        aria-hidden="true"
      />

      {/* Top Swiss Editorial Micro-Header */}
      <Motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-20 mx-auto grid w-full max-w-[1440px] grid-cols-2 sm:grid-cols-4 items-center gap-4 px-5 pt-5 text-[10px] sm:text-xs font-mono uppercase tracking-[0.18em] text-white/90 sm:px-8"
      >
        <div className="font-semibold">TAYDE</div>
        <div className="hidden sm:block text-white/80">
          Full-Stack Developer // IN
        </div>
        <div className="hidden sm:flex justify-center">
          <span className="inline-flex h-5 items-center rounded-full border border-white/60 px-2.5 text-[10px] font-bold tracking-widest">
            ST
          </span>
        </div>
        <div className="text-right text-white/85">Portfolio // 2026</div>
      </Motion.header>

      {/* 3D Animated Character Sequence */}
      <CharacterAnimation />

      {/* Bottom dark gradient scrim for crisp contrast */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-60 bg-gradient-to-t from-[#5F0303]/90 via-[#AE0909]/30 to-transparent"
        aria-hidden="true"
      />

      {/* Bottom Swiss Micro-Copy + Giant Edge-to-Edge Wordmark */}
      <div className="relative z-20 mt-auto w-full">
        <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 px-5 pb-3 sm:flex-row sm:items-end sm:px-8">
          {/* Left micro block */}
          <Motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.15 }}
            className="max-w-xs space-y-1.5 text-[11px] leading-relaxed text-white/90"
          >
            <p className="font-mono uppercase tracking-[0.18em] text-white/70">
              ^01 Profile
            </p>
            <p>
              I am Shekhar Tayde, a passionate Web Developer focused on building
              modern, scalable web applications.
            </p>
            <p
              className="text-[10px] text-white/75"
              style={{ fontFamily: '"Noto Sans JP", sans-serif' }}
            >
              私はシェカール・タイデです。モダンでスケーラブルなアプリケーションの構築に注力しています。
            </p>
          </Motion.div>

          {/* Right editorial statement + Chrome Disc */}
          <Motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.55, delay: 0.25 }}
            className="flex items-center gap-5 self-end"
          >
            <p className="max-w-[210px] text-right text-xs sm:text-sm font-medium uppercase leading-snug tracking-wide text-white">
              We shape ideas into products that stand out.
            </p>
            <span
              className="chrome-disc hidden sm:inline-block h-14 w-14 shrink-0 rounded-full"
              aria-hidden="true"
            />
          </Motion.div>
        </div>

        {/* Giant Edge-to-Edge Wordmark (STRAY aesthetic) */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.1, ease: "easeOut" }}
          className="w-full overflow-hidden px-2 sm:px-4 pb-16 sm:pb-2"
        >
          <h1 className="font-display w-full text-center text-[13.5vw] sm:text-[13vw] font-bold uppercase leading-[0.84] tracking-[-0.04em] text-white select-none">
            SHEKHAR
          </h1>
        </Motion.div>
      </div>

      <Navbar />
    </section>
  );
};

export default Home;
