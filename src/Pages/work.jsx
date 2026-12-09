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
    <section id="work" className="w-full overflow-hidden">
      {/* Concrete-Grey Editorial Manifesto Intro (STRAY style) */}
      <div className="bg-[#CECECC] px-5 py-16 sm:px-8 sm:py-24 text-[#111111]">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 flex items-center justify-between border-b border-[#111111]/20 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#454543]">
            <span>^02 Manifesto</span>
            <span>Engineering &amp; Design</span>
          </div>

          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="text-center"
          >
            <h2 className="font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase leading-[1.15] tracking-[-0.02em] text-[#111111]">
              We build products that
              <br className="hidden sm:block" /> don&apos;t ask for
            </h2>

            {/* Center Visual Accent Strip flanked by Swiss micro copy */}
            <div className="my-10 grid grid-cols-1 items-center gap-6 md:grid-cols-12">
              <p className="md:col-span-3 text-left text-xs leading-relaxed text-[#990707] font-medium">
                Full-stack web architectures engineered for speed, real-time
                responsiveness, and visual clarity.
              </p>

              <div className="md:col-span-6 grid grid-cols-2 gap-3">
                <div className="aspect-[4/3] overflow-hidden bg-[#AE0909]">
                  <img
                    src="/cybershield.png"
                    alt="CyberShield featured visual"
                    className="h-full w-full object-cover mix-blend-luminosity opacity-90"
                  />
                </div>
                <div className="aspect-[4/3] overflow-hidden bg-[#0B0B0B]">
                  <img
                    src="/chaosguard.png"
                    alt="ChaosGuard featured visual"
                    className="h-full w-full object-cover grayscale contrast-125 opacity-90"
                  />
                </div>
              </div>

              <p className="md:col-span-3 text-left md:text-right text-xs leading-relaxed text-[#990707] font-medium">
                From AI-driven resilience toolkits to 3D interactive web apps
                and real-time platforms.
              </p>
            </div>

            <p className="font-display text-2xl sm:text-4xl md:text-5xl font-bold uppercase leading-[1.15] tracking-[-0.02em] text-[#111111]">
              Attention —
              <br className="hidden sm:block" /> They take it
            </p>
          </Motion.div>
        </div>
      </div>

      {/* Vivid Red SELECTED WORK 26 Showcase Band */}
      <div className="bg-[#AE0909] px-5 py-16 sm:px-8 sm:py-24 text-white">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 flex items-center justify-between border-b border-white/25 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/85">
            <span>^03 Archive</span>
            <span>Selected Projects</span>
          </div>

          <Motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end"
          >
            <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase leading-[1.02] tracking-[-0.03em] text-white">
              SELECTED
              <span className="block">WORK 26</span>
            </h1>
            <p className="max-w-xs font-mono text-xs uppercase tracking-[0.16em] text-white/80">
              Showcasing 07 full-stack, AI, and interactive web builds.
            </p>
          </Motion.div>

          <div className="flex flex-col gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} index={index} {...project} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Work;
