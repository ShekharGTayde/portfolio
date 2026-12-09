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
      initial={{ y: 36, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
      className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 max-w-[calc(100vw-1.5rem)]"
    >
      <div className="flex items-center gap-1.5 sm:gap-2 rounded-full border border-white/20 bg-[#0B0B0B]/92 px-2.5 py-1.5 backdrop-blur-xl shadow-[0_14px_36px_rgba(0,0,0,0.45)]">
        <a
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          title="Download Resume"
          aria-label="Open Resume PDF"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#AE0909] text-white transition-colors duration-200 hover:bg-[#D10D0D] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
        </a>

        <div className="h-4 w-px bg-white/20 mx-0.5 shrink-0" aria-hidden="true" />

        <ul className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto">
          {navItems.map((item) => (
            <li key={item.href} className="shrink-0">
              <a
                href={item.href}
                className="inline-flex min-h-[40px] items-center justify-center rounded-full px-2.5 sm:px-3 text-[11px] sm:text-xs font-mono uppercase tracking-wider text-white/90 transition-colors duration-200 hover:bg-[#AE0909] hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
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
