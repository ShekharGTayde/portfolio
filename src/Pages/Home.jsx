import React from "react";
import { motion as Motion } from "motion/react";
import { ArrowDown, Shield } from "lucide-react";
import CharacterAnimation from "../Components/CharacterAnimation.jsx";
import Navbar from "../Components/Navbar.jsx";

const MarqueeCopy = () => (
  <div className="flex items-center gap-8 pr-8 font-poster text-6xl sm:text-8xl md:text-[7.5rem] leading-none tracking-[0.06em] uppercase select-none">
    <span>
      <strong className="text-[#F5EFEA]">WEL</strong>
      <span className="stroke-crimson">COME</span>
      <strong className="text-[#F5EFEA]"> TO MY </strong>
      <span className="stroke-crimson italic">PORTFOLIO</span>
    </span>
    <span className="text-red-500/80 text-4xl sm:text-5xl" aria-hidden="true">
      ◆
    </span>
  </div>
);

const Home = () => {
  return (
    <section
      id="home"
      className="relative min-h-dvh w-full overflow-hidden bg-[#060506] text-[#F5EFEA] flex flex-col justify-between"
    >
      {/* Background Noir Grid & Crimson Spotlight */}
      <div className="pointer-events-none absolute inset-0 noir-grid-bg opacity-80" />
      <div className="pointer-events-none absolute inset-0 noir-vignette" />
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[420px] w-[420px] md:h-[580px] md:w-[580px] rounded-full bg-red-800/20 blur-[110px]" />

      {/* Top Editorial Dossier Masthead */}
      {/* <Motion.header
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-20 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-6 sm:px-10"
      >
        <div className="flex items-center gap-3">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-red-700/60 bg-red-950/60 text-red-500">
            <Shield className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-red-400">
              Dossier // 001
            </p>
            <p className="font-display text-sm font-bold tracking-[0.18em] text-[#F5EFEA]">
              SHEKHAR TAYDE
            </p>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2.5 rounded-full border border-red-900/50 bg-[#110B0D]/80 px-4 py-1.5 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_10px_#ef4444]" />
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#D6CFCB]">
            Full-Stack Engineer
          </span>
        </div>
      </Motion.header> */}

      {/* Crimson Marquee Band */}
      <Motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15 }}
        className="pointer-events-none absolute top-[20%] md:top-[22%] left-0 z-[5] w-full overflow-hidden border-y border-red-600/40 bg-gradient-to-r from-[#2A0606]/90 via-[#7F1D1D]/90 to-[#2A0606]/90 py-3 md:py-4 shadow-[0_0_60px_rgba(153,27,27,0.35)]"
        aria-hidden="true"
      >
        <div className="noir-marquee-track">
          <MarqueeCopy />
          <MarqueeCopy />
          <MarqueeCopy />
          <MarqueeCopy />
        </div>
      </Motion.div>

      {/* 3D Animated Character Sequence */}
      <CharacterAnimation />

      {/* Bottom Vignette Gradient for crisp text contrast */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-15 h-64 bg-gradient-to-t from-[#060506] via-[#060506]/75 to-transparent" />

      {/* Bottom Bilingual Noir Intro Panels */}
      <div className="relative z-20 mx-auto mt-auto w-full max-w-7xl px-5 pb-24 pt-12 sm:px-10 md:pb-28">
        <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12">
          {/* English Dossier Note
          <Motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: "easeOut" }}
            className="md:col-span-5 rounded-xl border border-red-900/40 bg-[#0E090B]/85 p-4 sm:p-5 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.65)]"
          >
            <div className="mb-2 flex items-center gap-2">
              <span className="h-[2px] w-6 bg-red-600" />
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-red-400">
                Profile
              </span>
            </div>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#E7E0DC]">
              I am <span className="font-semibold text-white">Shekhar Tayde</span>, a
              passionate Web Developer focused on building modern, scalable web
              applications with surgical precision.
            </p>
          </Motion.div> */}

          {/* Center Scroll Cue */}
          <Motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="hidden md:flex md:col-span-2 flex-col items-center justify-center pb-2"
          >
            <a
              href="#work"
              className="group inline-flex flex-col items-center gap-2 text-xs font-mono uppercase tracking-[0.24em] text-[#B5ACA6] hover:text-red-400 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded-md p-2"
              aria-label="Scroll to Work section"
            >
              <span>Enter</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full border border-red-800/60 bg-[#140B0D] group-hover:border-red-500 group-hover:bg-red-950/60 transition-colors">
                <ArrowDown className="h-4 w-4 text-red-500" />
              </span>
            </a>
          </Motion.div>

          {/* Japanese Dossier Note */}
          {/* <Motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.35, ease: "easeOut" }}
            className="md:col-span-5 rounded-xl border border-red-900/40 bg-[#0E090B]/85 p-4 sm:p-5 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.65)] md:text-right"
          >
            <div className="mb-2 flex items-center gap-2 md:justify-end">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-red-400">
                JP // File
              </span>
              <span className="h-[2px] w-6 bg-red-600" />
            </div>
            <p
              className="text-xs sm:text-sm leading-relaxed text-[#CFC6C1]"
              style={{ fontFamily: '"Noto Sans JP", sans-serif' }}
            >
              私はシェカール・タイデです。モダンでスケーラブルなアプリケーションの構築に注力している、情熱的なデベロッパーです。
            </p>
          </Motion.div> */}
        </div>
      </div>

      <Navbar />
    </section>
  );
};

export default Home;
