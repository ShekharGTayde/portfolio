import React from "react";
import { motion as Motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Footer from "../Components/Footer";

const contactChannels = [
  {
    code: "^01",
    label: "Email",
    value: "shekhartayade410@gmail.com",
    href: "mailto:shekhartayade410@gmail.com?subject=Portfolio%20Contact&body=Hi%20Shekhar,",
    external: false,
  },
  {
    code: "^02",
    label: "GitHub",
    value: "github.com/ShekharGTayde",
    href: "https://github.com/ShekharGTayde",
    external: true,
  },
  {
    code: "^03",
    label: "LinkedIn",
    value: "in/shekhar-tayade",
    href: "https://www.linkedin.com/in/shekhar-tayade/",
    external: true,
  },
  {
    code: "^04",
    label: "LeetCode",
    value: "leetcode.com/u/shekhartayde",
    href: "https://leetcode.com/u/shekhartayde/",
    external: true,
  },
];

const Contact = () => {
  return (
    <section id="contact" className="w-full overflow-hidden">
      {/* Vivid Red Contact Band (matching STRONG IDEAS NEED DIRECTION) */}
      <div className="bg-[#AE0909] px-5 py-16 sm:px-8 sm:py-24 text-white">
        <div className="mx-auto max-w-[1440px]">
          {/* Top Editorial Bar */}
          <div className="mb-12 flex items-center justify-between border-b border-white/25 pb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-white/85">
            <span>^09 Inquiries</span>
            <span className="inline-flex h-5 items-center rounded-full border border-white/60 px-2.5 text-[10px] font-bold">
              ST
            </span>
            <span>Open to Work</span>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
            {/* Left Bold White Statement */}
            <Motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55 }}
              className="lg:col-span-6"
            >
              <h1 className="font-display text-3xl sm:text-5xl md:text-6xl font-bold uppercase leading-[1.04] tracking-[-0.03em] text-white">
                STRONG
                <span className="block">IDEAS NEED</span>
                <span className="block">DIRECTION</span>
              </h1>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-white/85">
                Have a question, project idea, or collaboration in mind? I’m
                always open to discussing new opportunities and meaningful work.
              </p>
            </Motion.div>

            {/* Right Hairline Contact Channels + Chrome Disc */}
            <Motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="lg:col-span-6 flex items-end gap-6"
            >
              <div className="flex-1 border-b border-white/30">
                {contactChannels.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? "_blank" : undefined}
                    rel={item.external ? "noopener noreferrer" : undefined}
                    aria-label={item.label}
                    className="group flex min-h-[56px] items-center justify-between border-t border-white/30 py-3 transition-colors duration-200 hover:bg-black/20 px-2 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] text-white/75">
                        {item.code}
                      </span>
                      <span className="font-display text-sm sm:text-base font-bold uppercase tracking-tight">
                        {item.label}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="hidden sm:inline font-mono text-xs text-white/80">
                        {item.value}
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </a>
                ))}
              </div>

              <span
                className="chrome-disc hidden sm:inline-block h-16 w-16 shrink-0 rounded-full"
                aria-hidden="true"
              />
            </Motion.div>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
};

export default Contact;
