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
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="group flex flex-col justify-between rounded-2xl border border-red-900/45 bg-[#120C0E] p-6 shadow-[0_18px_45px_rgba(0,0,0,0.75)] transition-colors duration-200 hover:border-red-600/70"
    >
      <div>
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded border border-red-800/60 bg-red-950/70 px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-red-300">
            Verified // 0{index + 1}
          </span>
          <span className="font-mono text-xs text-[#8F8580]">{date}</span>
        </div>

        <h3 className="font-display text-xl font-bold leading-snug text-[#F5EFEA]">
          {title}
        </h3>
        <p className="mt-2 text-sm font-semibold text-red-400">{institution}</p>

        {/* Document Preview Box */}
        <div className="mt-5 flex items-center gap-3.5 rounded-xl border border-red-900/40 bg-[#080506] p-4">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-red-800/50 bg-red-950/60 text-red-400">
            <FileCheck2 className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-[#F5EFEA]">
              Credential Document
            </p>
            <p className="font-mono text-xs text-[#8F8580]">
              Official Certificate
            </p>
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={() => window.open(fileUrl, "_blank", "noopener,noreferrer")}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white transition-colors duration-200 hover:bg-red-600 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
        >
          <span>View</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>

        <a
          href={fileUrl}
          download={downloadName}
          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-red-800/60 bg-[#1A1013] px-4 py-2 text-sm font-semibold text-[#E7E0DC] transition-colors duration-200 hover:border-red-500 hover:bg-red-950/70 hover:text-white cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          <Download className="h-4 w-4 text-red-400" aria-hidden="true" />
          <span>Download</span>
        </a>
      </div>
    </Motion.article>
  );
};

export default CertificateCard;
