import React from "react";
import { motion as Motion } from "motion/react";
import rideIcon from "../assets/rideIcon.png";
import samajh from "../assets/samajh.png";
import farmX from "../assets/farmX.png";
import AppleWeb from "../assets/AppleWeb.png";
import LailaIcon from "../assets/LailaIcon.png";
import ProjectCard from "../Components/ProjectCard";

const projects = [
  {
    title: "YATRII",
    image: rideIcon,
    alt: "Yatrii ride booking app preview",
    points: [
      "Built a full-stack MERN ride booking platform focused on scalability.",
      "Integrated Razorpay for secure ride payments.",
      "Implemented real-time ride updates using Socket.IO.",
      "Built a clean RESTful backend with Node.js and Express for managing users, rides, and payments.",
      "Designed a responsive and interactive UI, enhanced with 3D libraries for better user engagement.",
    ],
    tech: [
      "React",
      "Node",
      "Express",
      "MongoDB",
      "Razorpay",
      "Three.js",
      "GSAP",
      "Socket.IO",
    ],
    github: "https://github.com/ShekharGTayde/yatrii",
    live: "https://yatrii-1.onrender.com/",
  },
  {
    title: "CYBERSHIELD",
    image: "/cybershield.png",
    alt: "CyberShield fraud reporting portal",
    points: [
      "Built a cyber fraud reporting and prevention portal for defence personnel, veterans, and their families.",
      "Provides secure scam reporting and evidence preservation for submitted incidents.",
      "Includes case tracking by ID and a threat scanner for suspicious links.",
      "Features OPSEC guides to help users stay safe online.",
    ],
    tech: [
      "React",
      "MongoDB",
      "Express",
      "Node",
      "FastAPI",
      "Random Forest",
      "Regression",
      "Socket.IO",
    ],
    github: "https://github.com/ShekharGTayde/cybershield",
    live: "https://cybershield-1-hhfp.onrender.com/",
  },
  {
    title: "CHAOSGUARD",
    image: "/chaosguard.png",
    alt: "ChaosGuard chaos engineering control room dashboard",
    points: [
      "Built an AI-powered chaos engineering toolkit to test the resilience of Docker-based microservices.",
      "Runs controlled stop, restart, and network-latency experiments while monitoring service health with Prometheus.",
      "Uses Isolation Forest anomaly detection and resilience scoring to analyze experiment results.",
      "Automates multi-step experiments and load tests, with AI-generated reports to guide service hardening.",
    ],
    tech: [
      "MongoDB",
      "Express",
      "React",
      "Node",
      "Docker",
      "Prometheus",
      "FastAPI",
    ],
    github: "https://github.com/ShekharGTayde/choas-engineering-toolkit",
  },
  {
    title: "SAMAJH-AI",
    image: samajh,
    alt: "Samajh AI contract analyzer preview",
    points: [
      "Built the backend for this hackathon group project to simplify complex loan agreements into plain, user-friendly language using AI.",
      "Detected hidden clauses, risks, and unfair terms in contracts.",
      "Extracted key details like interest rate, EMI, tenure, and penalties.",
      "Performed affordability checks to assess user’s repayment capacity.",
      "Included interactive Q&A and quizzes to test user understanding of agreements.",
    ],
    tech: [
      "React",
      "Node",
      "Express",
      "MongoDB",
      "NLP",
      "OCR",
      "Random Forest",
    ],
    github: "https://github.com/ShekharGTayde/Samajh",
  },
  {
    title: "FARMX",
    image: farmX,
    alt: "FarmX smart agriculture platform preview",
    points: [
      "Built the backend for this hackathon group project to recommend optimal crops based on soil, weather, and environmental data.",
      "Integrated real-time weather and market price APIs for data-driven decisions.",
      "Predicted crop yield and disease risks using machine learning models.",
      "Enabled data visualization dashboard for farm analytics and trends.",
    ],
    tech: ["React", "Node", "Express", "MongoDB", "Random Forest", "REST APIs"],
    github: "https://github.com/saurabh7121/Cycloastra",
  },
  {
    title: "APPLE WEBSITE CLONE",
    image: AppleWeb,
    alt: "Apple website clone 3D showcase",
    points: [
      "Built a pixel-perfect Apple website clone.",
      "Integrated 3D components and smooth animations.",
      "Optimized for responsiveness and performance.",
      "Designed a fully responsive layout optimized for desktop, tablet, and mobile devices.",
      "Structured reusable components to ensure clean, maintainable, and performant frontend code.",
    ],
    tech: ["React", "Three.js", "GSAP"],
    github: "https://github.com/ShekharGTayde/iphone.com",
    live: "https://iphone-com-hazel.vercel.app/",
  },
  {
    title: "LAILA VIRTUAL ASSISTANT",
    image: LailaIcon,
    alt: "Laila Virtual Assistant browser interface",
    points: [
      "Developed a browser-based virtual assistant using JavaScript Speech Synthesis API for voice output.",
      "Implemented basic command recognition to respond to predefined user queries.",
      "Used Web APIs to demonstrate text-to-speech functionality in modern browsers.",
      "Designed a simple and lightweight UI focused on learning voice interaction concepts.",
      "Gained hands-on experience with JavaScript event handling and DOM manipulation.",
    ],
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/ShekharGTayde/Laila-VirtualAssistant.git",
    live: "https://shekhargtayde.github.io/Laila-VirtualAssistant/",
  },
];

const Work = () => {
  return (
    <section
      id="work"
      className="relative w-full overflow-hidden border-t border-red-950/60 bg-[#0A0607] px-4 py-20 sm:px-8 lg:px-12"
    >
      {/* Atmospheric crimson glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-96 w-[700px] rounded-full bg-red-900/15 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center">
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-14 text-center"
        >
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            Operations // Archive
          </p>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-black tracking-[0.08em] text-[#F5EFEA]">
            WORK
          </h1>
          <div className="mx-auto mt-3 h-[2px] w-24 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
          <p className="mt-4 text-sm sm:text-base text-[#B5ACA6]">
            Showcasing My Creations
          </p>
        </Motion.div>

        <div className="flex w-full flex-col items-center gap-8 sm:gap-10">
          {projects.map((project, index) => (
            <ProjectCard key={project.title} index={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
