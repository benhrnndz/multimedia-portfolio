"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

const EASE_OUT_EXPO = [0.19, 1, 0.22, 1] as const;

export function ServicesSection() {
  return (
    <section id="services" className="relative scroll-mt-20 py-20 sm:py-28 border-t border-line">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-14 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mb-3">
              Services
            </p>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] text-fg">
              What I can take off{" "}
              <span className="font-serif italic font-normal">your plate.</span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm text-muted leading-relaxed">
            Available for per-project bookings, monthly creator retainers, and
            full-time post-production teams.
          </p>
        </div>

        {/* Hairline-Divided Editorial Ledger */}
        <div className="border-t border-line">
          {PORTFOLIO.services.map((service, idx) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.4, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
              className="group grid grid-cols-1 lg:grid-cols-12 gap-6 py-8 sm:py-10 border-b border-line hover:bg-wash transition-colors duration-200 -mx-4 px-4 rounded-lg"
            >
              {/* Index & Title */}
              <div className="lg:col-span-5 flex items-baseline gap-4">
                <span className="font-mono text-xs text-muted tabular-nums shrink-0">
                  {service.number}
                </span>
                <div>
                  <h3 className="text-lg sm:text-xl font-medium text-fg tracking-[-0.015em]">
                    {service.title}
                  </h3>
                  <p className="mt-1.5 font-mono text-[11px] text-muted">
                    Turnaround: {service.turnaround}
                  </p>
                </div>
              </div>

              {/* Description & Deliverables */}
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm text-muted leading-relaxed">
                  {service.description}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-fg-secondary">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="text-accent mt-0.5">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action */}
              <div className="lg:col-span-2 flex lg:flex-col lg:items-end justify-between gap-2">
                <span className="text-xs text-muted lg:text-right">
                  {service.idealFor}
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1 text-xs font-medium text-fg hover:text-accent transition-colors shrink-0"
                >
                  Inquire
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4-Step Editorial Process Rule */}
        <div className="mt-20">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted mb-8">
            Workflow
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {PORTFOLIO.workflow.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.38, delay: idx * 0.04, ease: EASE_OUT_EXPO }}
                className="pt-5 border-t border-line-strong"
              >
                <span className="font-mono text-[11px] text-accent tabular-nums">
                  {item.step}
                </span>
                <h4 className="mt-2.5 text-sm font-medium text-fg">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs sm:text-[13px] text-muted leading-relaxed">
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
