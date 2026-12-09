import React from "react";
import { motion as Motion } from "motion/react";
import CertificateCard from "../Components/CertificateCard";

const certificates = [
  {
    title: "Full Stack Web Development 1.0",
    institution: "Physics Wallah",
    date: "Sep 2024",
    fileUrl: "/web-development.jpeg",
    downloadName: "Shekhar-Full-Stack-Web-Development.jpeg",
  },
  {
    title: "Geospatial Analysis using Google Earth Engine",
    institution: "Indian Space Research Organisation",
    date: "Sep 2024",
    fileUrl: "/isro.jpeg",
    downloadName: "Shekhar-ISRO-Geospatial-Analysis.jpeg",
  },
  {
    title: "Google Solution Challenge Participation",
    institution: "Google Developer Group",
    date: "Sep 2025",
    fileUrl: "/solution-challenge.jpeg",
    downloadName: "Shekhar-Google-Solution-Challenge.jpeg",
  },
];

const Certificate = () => {
  return (
    <section
      id="cert"
      className="relative w-full overflow-hidden bg-[#0B0B0B] px-5 py-20 sm:px-8 text-white"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="mb-10 flex items-center justify-between border-b border-white/15 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/65">
          <span>^07 Credentials</span>
          <span>Learning · Certified · Applied</span>
        </div>

        <Motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase tracking-[-0.03em] text-white">
            CERTIFICATES
          </h1>
        </Motion.div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {certificates.map((cert, index) => (
            <CertificateCard key={cert.title} index={index} {...cert} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificate;
