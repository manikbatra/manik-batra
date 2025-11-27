"use client";

import { ReactNode } from "react";
import { motion } from "framer-motion";

type SectionProps = {
  id?: string;
  title: string;
  eyebrow?: string;
  children: ReactNode;
};

export function Section({ id, title, eyebrow, children }: SectionProps) {
  return (
    <section id={id} className="py-16 md:py-24 border-b border-neutral-900/40">
      <div className="max-w-5xl mx-auto px-4">
        {eyebrow && (
          <p className="text-sm uppercase tracking-[0.2em] text-neutral-400 mb-2">
            {eyebrow}
          </p>
        )}
        <motion.h2
          className="text-2xl md:text-3xl font-semibold text-neutral-50 mb-6"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          {title}
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          viewport={{ once: true, amount: 0.3 }}
          className="space-y-4 text-neutral-200"
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
}
