import React from "react";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="relative z-10 w-full border-t border-red-900/50 bg-[#0D0709] pb-24 pt-6 sm:pb-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 text-center font-mono text-xs uppercase tracking-[0.18em] text-[#B5ACA6] sm:flex-row sm:px-8">
        <p>Copyright &copy; 2026</p>

        <p>
          Design &amp; Development by{" "}
          <a
            href="https://github.com/ShekharGTayde"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-red-400 underline underline-offset-4 transition-colors duration-200 hover:text-red-300 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 rounded"
          >
            Shekhar Tayde
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
