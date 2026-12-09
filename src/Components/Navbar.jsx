import React from "react";
import { motion as Motion } from "motion/react";
import { FileText } from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "Exp", href: "#exp" },
  { label: "Edu", href: "#edu" },
  { label: "Cert", href: "#cert" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

const Navbar = () => {
  return (
    <Motion.nav
      aria-label="Primary Navigation"
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, delay: 0.25, ease: "easeOut" }}
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 max-w-[calc(100vw-1.5rem)]"
    >
      <div className="flex items-center gap-1.5 sm:gap-2 rounded-xl border border-red-800/50 bg-[#0B0708]/92 px-2.5 py-1.5 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.9),0_0_24px_rgba(153,27,27,0.28)]">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          title="Download Resume"
          aria-label="Open Resume PDF"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-red-700/60 bg-red-950/70 text-red-400 transition-colors duration-200 hover:bg-red-700 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
        </a>

        <div className="h-5 w-px bg-red-900/50 mx-0.5 shrink-0" aria-hidden="true" />

        <ul className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar">
          {navItems.map((item) => (
            <li key={item.href} className="shrink-0">
              <a
                href={item.href}
                className="inline-flex min-h-[40px] items-center justify-center rounded-lg px-2 sm:px-3 text-xs sm:text-sm font-semibold tracking-wide text-[#E7E0DC] transition-colors duration-200 hover:bg-red-950/70 hover:text-red-400 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Motion.nav>
  );
};

export default Navbar;
