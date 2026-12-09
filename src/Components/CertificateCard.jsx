import React from "react";
import { motion as Motion } from "motion/react";
import { ArrowUpRight, Download, FileCheck2 } from "lucide-react";

const CertificateCard = ({
  index = 0,
  title,
  institution,
  date,
  fileUrl,
  downloadName,
}) => {
  return (
    <Motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="flex flex-col justify-between border border-white/15 bg-[#121212] p-6 text-white transition-colors duration-200 hover:border-[#AE0909]"
    >
      <div>
        <div className="mb-4 flex items-center justify-between border-b border-white/15 pb-3">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#E54848]">
            ^0{index + 1} Verified
          </span>
          <span className="font-mono text-xs text-white/65">{date}</span>
        </div>

        <h3 className="font-display text-lg font-bold uppercase leading-snug text-white">
          {title}
        </h3>
        <p className="mt-2 text-sm font-medium text-[#E54848]">{institution}</p>

        <div className="mt-5 flex items-center gap-3 border border-white/15 bg-[#080808] p-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#AE0909] text-white">
            <FileCheck2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-white">
              Credential Document
            </p>
            <p className="font-mono text-[11px] text-white/60">
              Official Certificate
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={() => window.open(fileUrl, "_blank", "noopener,noreferrer")}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 bg-[#AE0909] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-[#D10D0D] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <span>View</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <a
          href={fileUrl}
          download={downloadName}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 border border-white/30 px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-white transition-colors duration-200 hover:bg-white hover:text-[#0B0B0B] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          <span>Download</span>
        </a>
      </div>
    </Motion.article>
  );
};

export default CertificateCard;
