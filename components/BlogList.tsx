// components/BlogList.tsx
"use client";

import { posts } from "@/data/posts";
import { motion } from "framer-motion";

export function BlogList() {
  if (!posts.length) return null;

  return (
    <div className="space-y-3">
      {posts.map((post, idx) => (
        <motion.article
          key={post.slug}
          className="rounded-2xl border border-neutral-800 bg-neutral-900/30 p-4"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: idx * 0.03 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
            <h3 className="text-sm md:text-base font-semibold text-neutral-50">
              {post.title}
            </h3>
            <span className="text-[11px] text-neutral-400">
              {post.readingTime}
            </span>
          </div>
          <p className="text-xs text-neutral-400 mb-2">
            {new Date(post.date).toLocaleDateString("en-GB", {
              year: "numeric",
              month: "short",
              day: "2-digit",
            })}
          </p>
          <p className="text-sm text-neutral-200 mb-3">{post.summary}</p>
          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-1.5">
              {post.tags.map((t) => (
                <span
                  key={t}
                  className="text-[10px] rounded-full border border-neutral-700 px-2 py-0.5 text-neutral-300"
                >
                  {t}
                </span>
              ))}
            </div>
            <span className="text-[11px] text-neutral-400 italic">
              Full article coming soon
            </span>
          </div>
        </motion.article>
      ))}
    </div>
  );
}
