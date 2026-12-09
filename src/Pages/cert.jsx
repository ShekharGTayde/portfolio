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
      className="relative w-full overflow-hidden border-t border-red-950/60 bg-[#060506] px-4 py-20 sm:px-8"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-14 text-center"
        >
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            Clearance // Verified
          </p>
          <h1 className="font-display text-4xl sm:text-7xl md:text-8xl font-black tracking-[0.08em] text-[#F5EFEA]">
            CERTIFICATES
          </h1>
          <div className="mx-auto mt-3 h-[2px] w-24 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
          <p className="mt-4 text-sm sm:text-base text-[#B5ACA6]">
            Learning. Certified. Applied
          </p>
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
