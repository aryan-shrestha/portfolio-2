"use client";

import { siteMetadata } from "@/data/site";
import { ArrowUpRight } from "lucide-react";


export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative w-full px-6 sm:px-12 py-12 md:py-24 bg-background text-foreground">
      {/* Background Footer Gradient */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute bottom-[-30%] left-[-20%] w-[60%] h-[120%] bg-zinc-800/40 blur-[120px] rounded-full mix-blend-screen animate-float-ambient-slow" />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-12 relative z-10">
        
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-semibold capitalize">
            Let's build something exceptional.
          </h2>
          <a 
            href={`mailto:${siteMetadata.email}`}
            className="inline-flex items-center gap-2 text-xl hover:opacity-70 transition-opacity"
          >
            {siteMetadata.email} <ArrowUpRight size={20} />
          </a>
        </div>

        <div className="flex flex-col md:items-end gap-6 text-sm text-muted">
          <div className="flex gap-6">
            {siteMetadata.socials.map((social) => (
              <a 
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="hover:text-foreground transition-colors"
                aria-label={social.name}
              >
                {social.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-6">
            <span>&copy; {new Date().getFullYear()} {siteMetadata.author}</span>
            <button 
              onClick={scrollToTop}
              className="hover:text-foreground transition-colors uppercase tracking-widest text-xs"
            >
              Back to top
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
