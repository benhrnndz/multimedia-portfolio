"use client";

import { motion } from "framer-motion";
import { PORTFOLIO } from "@/data/portfolio";

export function SkillsToolsSection() {
  return (
    <section id="skills" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#e2b46d] mb-3">
            Skills & Editing Suite
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] text-[#f5f3ee]">
            Industry-standard{" "}
            <span className="font-serif italic font-normal text-[#e2b46d]">
              tools
            </span>{" "}
            backed by editorial craft.
          </h2>
        </div>

        {/* Software & Tools */}
        <div className="mb-16">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#989690] mb-6">
            Software & Pipeline
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PORTFOLIO.tools.map((tool, idx) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="rounded-2xl border border-white/[0.08] bg-[#0e0e12] p-6 hover:border-white/20 transition-colors"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-mono text-sm font-bold border"
                    style={{
                      backgroundColor: `${tool.accent}18`,
                      borderColor: `${tool.accent}45`,
                      color: tool.accent,
                    }}
                  >
                    {tool.code}
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-[#f5f3ee]">
                      {tool.name}
                    </h3>
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#989690]">
                      {tool.category}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-[#989690] leading-relaxed">{tool.role}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Core Craft & Skills */}
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#989690] mb-6">
            Core Craft & Capabilities
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PORTFOLIO.skills.map((skill, idx) => (
              <motion.div
                key={skill.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg font-semibold text-[#f5f3ee]">
                    {skill.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#989690] leading-relaxed">
                    {skill.description}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[10px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.07] text-[#e2b46d]/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
