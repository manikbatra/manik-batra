// app/page.tsx
"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, FileText } from "lucide-react";
import { NavBar } from "@/components/NavBar";
import { Section } from "@/components/Section";
import { ExperienceTimeline } from "@/components/ExperienceTimeline";
import { CaseGrid } from "@/components/CaseGrid";
import { BlogList } from "@/components/BlogList";
import { profile } from "@/data/profile";

export default function HomePage() {
  return (
    <div id="top" className="bg-neutral-950 text-neutral-50">
      <NavBar />

      {/* HERO */}
      <main className="max-w-5xl mx-auto px-4 pt-10 md:pt-16 pb-24">
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-[2.2fr,1.3fr] gap-10 md:gap-16 items-start"
        >
          <div className="space-y-6">
            <p className="text-xs uppercase tracking-[0.25em] text-neutral-400">
              Global Data Product • AI-ready Platforms • Enterprise Transformation
            </p>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
              {profile.name}
            </h1>
            <p className="text-base md:text-lg text-neutral-200">
              Global Data Product Leader specialising in AI-ready data platforms,
              Salesforce &amp; Foundry integration, and scaled omnichannel
              engagement across 40+ markets.
            </p>
            <p className="text-sm md:text-base text-neutral-300 leading-relaxed">
              I build and scale enterprise ecosystems that connect data,
              platforms, and teams — turning complex MarTech stacks into
              simple, measurable customer impact.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-neutral-600 bg-neutral-50 text-neutral-950 px-4 py-2 text-sm font-medium hover:bg-white transition"
              >
                <Mail className="w-4 h-4" />
                Contact me
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-100 hover:border-neutral-400 transition"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-neutral-800 px-4 py-2 text-sm text-neutral-300 hover:border-neutral-500 transition"
              >
                <FileText className="w-4 h-4" />
                Download CV (add link)
              </a>
            </div>
          </div>

          <div className="space-y-4 text-sm text-neutral-300">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900/40 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-2">
                Snapshot
              </p>
              <p className="text-sm text-neutral-100 mb-2">
                {profile.summary}
              </p>
              <p className="text-xs text-neutral-400 mt-3">
                Based in {profile.location}
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-900 bg-neutral-900/30 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-neutral-400 mb-2">
                Topics I love discussing
              </p>
              <ul className="flex flex-wrap gap-2">
                {profile.topicsILove.map((t) => (
                  <li
                    key={t}
                    className="text-xs rounded-full border border-neutral-700 px-3 py-1 text-neutral-200"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </motion.section>
      </main>

      {/* ABOUT */}
      <Section id="about" title="About" eyebrow="Who I am">
        <p className="text-sm md:text-base leading-relaxed">
          Over 12+ years across AbbVie, Nestlé, and Publicis Sapient, I&apos;ve
          led global programmes that connect data, platforms, and people. My work
          sits at the intersection of{" "}
          <span className="font-semibold">
            data product strategy, Salesforce &amp; Foundry, commercial operations,
          </span>{" "}
          and{" "}
          <span className="font-semibold">
            AI-enablement for marketing and sales teams
          </span>
          .
        </p>
        <p className="text-sm md:text-base leading-relaxed">
          I enjoy simplifying complex architectures into clear, business-aligned
          data products, creating global standards that affiliates actually want
          to use, and building cross-functional teams that can execute
          consistently across 40+ markets.
        </p>
      </Section>

      {/* IMPACT */}
      <Section
        id="achievements"
        title="Impact & Outcomes"
        eyebrow="What I deliver"
      >
        <ul className="space-y-2 text-sm md:text-base">
          {profile.achievements.map((a) => (
            <li key={a}>• {a}</li>
          ))}
        </ul>
      </Section>

      {/* EXPERIENCE */}
      <Section
        id="experience"
        title="Experience"
        eyebrow="Career timeline"
      >
        <ExperienceTimeline />
      </Section>

      {/* WORK / CASE STUDIES */}
      <Section
        id="work"
        title="Selected Work"
        eyebrow="Case studies"
      >
        <p className="text-sm md:text-base mb-4">
          A few representative initiatives. Full case study pages are coming soon —
          these cards are placeholders you can extend into dedicated pages.
        </p>
        <CaseGrid />
      </Section>

      {/* WRITING / BLOG */}
      <Section
        id="writing"
        title="Writing"
        eyebrow="Perspectives & frameworks"
      >
        <p className="text-sm md:text-base mb-4">
          Long-form posts and frameworks on data products, AI-ready architectures,
          and enterprise transformation. These entries are placeholders – you can
          start by turning your best LinkedIn posts into articles.
        </p>
        <BlogList />
      </Section>

      {/* EXPERTISE */}
      <Section
        id="expertise"
        title="Expertise & Focus Areas"
        eyebrow="Where I create leverage"
      >
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          {profile.competencies.map((c) => (
            <div
              key={c}
              className="rounded-xl border border-neutral-800 bg-neutral-900/30 p-3"
            >
              {c}
            </div>
          ))}
        </div>
      </Section>

      {/* CONTACT */}
      <Section
        id="contact"
        title="Let’s collaborate"
        eyebrow="Get in touch"
      >
        <p className="text-sm md:text-base">
          If you&apos;re exploring how to scale data products, harmonize
          Salesforce, Foundry and Veeva, or enable AI-ready data for omnichannel
          engagement, I&apos;d be happy to connect.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-neutral-600 bg-neutral-50 text-neutral-950 px-4 py-2 text-sm font-medium hover:bg-white transition"
          >
            <Mail className="w-4 h-4" />
            <span>Email</span>
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            className="inline-flex items-center gap-2 rounded-full border border-neutral-700 px-4 py-2 text-sm text-neutral-100 hover:border-neutral-400 transition"
          >
            <Linkedin className="w-4 h-4" />
            <span>LinkedIn</span>
          </a>
        </div>
      </Section>

      <footer className="py-8 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </footer>
    </div>
  );
}
