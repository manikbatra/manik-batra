"use client";

import { profile } from "@/data/profile";
import { motion } from "framer-motion";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#work", label: "Work" },
  { href: "#writing", label: "Writing" },
  { href: "#contact", label: "Contact" },
];

export function NavBar() {
  return (
    <header className="sticky top-0 z-30 backdrop-blur-md bg-neutral-950/70 border-b border-neutral-900/60">
      <nav className="max-w-5xl mx-auto px-4 flex items-center justify-between h-14 md:h-16">
        <motion.a
          href="#top"
          className="text-sm font-semibold tracking-tight text-neutral-50"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {profile.name}
        </motion.a>
        <div className="hidden md:flex gap-6 text-xs text-neutral-300">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-white transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
