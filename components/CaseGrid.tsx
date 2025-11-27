// components/CaseGrid.tsx
"use client";

import { caseStudies } from "@/data/caseStudies";
import { motion } from "framer-motion";

export function CaseGrid() {
  return (
    <div className="grid md:grid-cols-2 gap-4 md:gap-6">
      {caseStudies.map((cs, idx) => (
        <motion.article
          key={cs.slug}
          className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4 flex flex-col justify-between"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: idx * 0.04 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div>
            <div className="flex items-center justify-between gap-3 mb-2">
              <h3 className="text-sm md:text-base font-semibold text-neutral-50">
                {cs.title}
              </h3>
              {cs.status === "coming-soon" && (
                <span className="text-[10px] uppercase tracking-[0.18em] rounded-full border border-neutral-700 px-2 py-1 text-neutral-400">
                  Coming soon
                </span>
              )}
            </div>
            <p className="text-xs text-neutral-400 mb-1">
              {cs.role} • {cs.company}
            </p>
            <p className="text-xs text-neutral-500 mb-3">{cs.timeframe}</p>
            <p className="text-sm text-neutral-200 mb-2">{cs.summary}</p>
            <p className="text-xs text-neutral-400">{cs.impact}</p>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {cs.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] rounded-full border border-neutral-700 px-2 py-0.5 text-neutral-300"
                >
                  {tag}
                </span>
              ))}
            </div>
            <span className="text-[11px] text-neutral-400 italic">
              Case study page coming soon
            </span>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
