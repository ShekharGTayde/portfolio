import React from "react";

const Footer = () => {
  return (
    <footer
      id="footer"
      className="relative w-full overflow-hidden bg-[#CECECC] pt-10 pb-20 text-[#111111]"
    >
      <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-2 px-5 pb-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#454543] sm:flex-row sm:px-8">
        <p>Copyright &copy; 2026</p>

        <p>
          Design &amp; Development by{" "}
          <a
            href="https://github.com/ShekharGTayde"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#990707] underline underline-offset-4 transition-colors duration-200 hover:text-[#111111] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AE0909]"
          >
            Shekhar Tayde
          </a>
        </p>
      </div>

      {/* Giant Red Edge-to-Edge Wordmark (matching STRAY bottom-right footer) */}
      <div className="w-full overflow-hidden px-2 sm:px-4">
        <p className="font-display w-full text-center text-[13.5vw] sm:text-[13vw] font-bold uppercase leading-[0.84] tracking-[-0.04em] text-[#AE0909] select-none">
          SHEKHAR
        </p>
      </div>
    </footer>
  );
};

export default Footer;
