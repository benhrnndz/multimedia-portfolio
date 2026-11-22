"use client";

import { motion } from "framer-motion";
import { Check, Clock, ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

export function ServicesSection() {
  return (
    <section id="services" className="relative py-24 sm:py-32 border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="max-w-2xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#e2b46d] mb-3">
            Services & Packages
          </p>
          <h2 className="text-3xl sm:text-5xl font-semibold tracking-[-0.025em] text-[#f5f3ee]">
            Post-production tailored to{" "}
            <span className="font-serif italic font-normal text-[#e2b46d]">
              your goals.
            </span>
          </h2>
          <p className="mt-4 text-base text-[#989690] leading-relaxed">
            Available for per-project bookings, monthly creator retainers, and full-time
            editorial roles.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PORTFOLIO.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: idx * 0.06 }}
              className="group relative rounded-2xl border border-white/[0.08] bg-[#0e0e12] p-7 sm:p-8 flex flex-col justify-between hover:border-[#e2b46d]/40 transition-all duration-500"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#e2b46d]">
                    {service.number}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08] text-[#989690]">
                    <Clock className="w-3 h-3 text-[#e2b46d]" />
                    {service.turnaround}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-[#f5f3ee] tracking-tight">
                  {service.title}
                </h3>
                <p className="mt-1 text-sm text-[#e2b46d]/90">{service.subtitle}</p>
                <p className="mt-4 text-sm text-[#989690] leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#f5f3ee]/85"
                    >
                      <Check className="w-4 h-4 text-[#e2b46d] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 pt-5 border-t border-white/[0.07] flex flex-wrap items-center justify-between gap-3">
                <span className="font-mono text-[11px] text-[#989690]">
                  Ideal for: <span className="text-[#f5f3ee]/80">{service.idealFor}</span>
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 font-mono text-xs uppercase tracking-[0.14em] text-[#e2b46d] group-hover:translate-x-0.5 transition-transform"
                >
                  Inquire
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4-Step Workflow */}
        <div className="mt-20 pt-16 border-t border-white/[0.06]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#e2b46d] mb-2">
                How I Work
              </p>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#f5f3ee] tracking-tight">
                A frictionless editing pipeline.
              </h3>
            </div>
            <p className="font-mono text-xs text-[#989690]">
              Transparent milestones · Zero guesswork
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PORTFOLIO.workflow.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-6"
              >
                <span className="font-mono text-xs text-[#e2b46d] tracking-[0.2em]">
                  STEP {item.step}
                </span>
                <h4 className="mt-3 text-base font-semibold text-[#f5f3ee]">
                  {item.title}
                </h4>
                <p className="mt-2 text-sm text-[#989690] leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
