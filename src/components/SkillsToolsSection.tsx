"use client";

import { motion } from "framer-motion";
import { PORTFOLIO } from "@/data/portfolio";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

export function SkillsToolsSection() {
  return (
    <section id="skills" className="relative py-20 sm:py-28 border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="mb-14 max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#8c8a84] mb-3">
            Suite &amp; Craft
          </p>
          <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-[#f2f0eb]">
            Tools I work in daily, and the{" "}
            <span className="font-serif italic font-normal">craft</span> behind them.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Software Specification Table */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8c8a84] pb-3 border-b border-white/[0.08]">
              Software &amp; Pipeline
            </p>
            <div>
              {PORTFOLIO.tools.map((tool, idx) => (
                <motion.div
                  key={tool.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: idx * 0.03, ease: EASE_OUT_EXPO }}
                  className="py-4 border-b border-white/[0.07] grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
                >
                  <div className="sm:col-span-5 flex items-baseline gap-3">
                    <span className="font-mono text-[11px] text-[#d9a85b] w-6 shrink-0">
                      {tool.code}
                    </span>
                    <span className="text-sm font-medium text-[#f2f0eb]">
                      {tool.name}
                    </span>
                  </div>
                  <p className="sm:col-span-7 text-xs sm:text-[13px] text-[#8c8a84] leading-relaxed pl-9 sm:pl-0">
                    {tool.role}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Core Craft Index */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8c8a84] pb-3 border-b border-white/[0.08]">
              Core Capabilities
            </p>
            <div className="divide-y divide-white/[0.07]">
              {PORTFOLIO.skills.map((skill, idx) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.35, delay: idx * 0.03, ease: EASE_OUT_EXPO }}
                  className="py-4"
                >
                  <h3 className="text-sm font-medium text-[#f2f0eb]">{skill.title}</h3>
                  <p className="mt-1 text-xs sm:text-[13px] text-[#8c8a84] leading-relaxed">
                    {skill.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
