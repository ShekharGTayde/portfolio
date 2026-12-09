import React from "react";
import { motion as Motion } from "motion/react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { Mail, ArrowUpRight } from "lucide-react";
import Footer from "../Components/Footer";

const socials = [
  {
    name: "GitHub",
    handle: "@ShekharGTayde",
    href: "https://github.com/ShekharGTayde",
    icon: <FaGithub className="h-6 w-6" aria-hidden="true" />,
  },
  {
    name: "LinkedIn",
    handle: "in/shekhar-tayade",
    href: "https://www.linkedin.com/in/shekhar-tayade/",
    icon: <FaLinkedin className="h-6 w-6" aria-hidden="true" />,
  },
  {
    name: "LeetCode",
    handle: "u/shekhartayde",
    href: "https://leetcode.com/u/shekhartayde/",
    icon: <SiLeetcode className="h-6 w-6" aria-hidden="true" />,
  },
];

const Contact = () => {
  return (
    <section
      id="contact"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden border-t border-red-950/60 bg-[#060506]"
    >
      {/* Background Crimson Glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-[760px] rounded-full bg-red-900/20 blur-[150px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-4 py-20 sm:px-8">
        {/* Dramatic Heading */}
        <Motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-14 text-center"
        >
          <p className="mb-2 font-mono text-xs uppercase tracking-[0.3em] text-red-500">
            Direct Line // Inquiries
          </p>
          <h1 className="font-display text-4xl sm:text-7xl md:text-8xl lg:text-9xl font-black tracking-[0.06em] text-[#F5EFEA]">
            LET&apos;S CONNECT
          </h1>
          <div className="mx-auto mt-3 h-[2px] w-28 bg-gradient-to-r from-transparent via-red-600 to-transparent" />
        </Motion.div>

        {/* Main Contact Grid */}
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
          {/* Left Callout Card */}
          <Motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="md:col-span-7 rounded-2xl border border-red-900/45 bg-[#120C0E] p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-red-400">
              Open Channel
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-[#F5EFEA]">
              Got a project or opportunity?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#C9C0BB]">
              Have a question, project idea, or collaboration in mind? I’m
              always open to discussing new opportunities and meaningful work.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="mailto:shekhartayade410@gmail.com?subject=Portfolio%20Contact&body=Hi%20Shekhar,"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-xl bg-red-700 px-6 py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[0_8px_24px_rgba(185,28,28,0.45)] transition-colors duration-200 hover:bg-red-600 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Send Me an Email</span>
              </a>
            </div>
          </Motion.div>

          {/* Right Social Syndicate Links */}
          <Motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="md:col-span-5 flex flex-col gap-4"
          >
            {socials.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                className="group flex min-h-[68px] items-center justify-between rounded-2xl border border-red-900/45 bg-[#120C0E] px-5 py-4 transition-colors duration-200 hover:border-red-600 hover:bg-[#1A0F13] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-red-800/50 bg-red-950/60 text-red-400 transition-colors duration-200 group-hover:bg-red-700 group-hover:text-white">
                    {social.icon}
                  </span>
                  <div>
                    <p className="font-display text-base font-bold text-[#F5EFEA]">
                      {social.name}
                    </p>
                    <p className="font-mono text-xs text-[#9C928D]">
                      {social.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-5 w-5 text-[#8F8580] transition-colors duration-200 group-hover:text-red-400"
                  aria-hidden="true"
                />
              </a>
            ))}
          </Motion.div>
        </div>
      </div>

      <Footer />
    </section>
  );
};

export default Contact;
