"use client";

import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export function FeaturedProjectList() {
  const featured = projects.filter(p => p.featured);

  return (
    <section className="w-full px-6 sm:px-12 py-24">
      <div className="max-w-7xl mx-auto mb-16 flex justify-between items-end">
        <h2 className="text-3xl font-medium tracking-tight">Selected Work</h2>
        <Link 
          href="/work" 
          className="text-sm tracking-widest uppercase hover:text-white transition-colors border-b border-transparent hover:border-white pb-1"
        >
          View all
        </Link>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col gap-24 md:gap-32">
        {featured.map((project, index) => (
          <motion.div 
            key={project.slug}
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] as any }}
          >
            <Link href={`/work/${project.slug}`} className="group block">
              <div className="flex flex-col md:flex-row gap-6 md:gap-12 items-start">
                {/* Meta details */}
                <motion.div 
                  className="md:w-1/4 pt-2 order-2 md:order-1 flex flex-col gap-6"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                  transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] as any }}
                >
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-muted mb-2">Year</span>
                    <span className="text-sm">{project.year}</span>
                  </div>
                  <div>
                    <span className="block text-xs uppercase tracking-widest text-muted mb-2">Services</span>
                    <ul className="text-sm space-y-1">
                      {project.services.map(s => <li key={s}>{s}</li>)}
                    </ul>
                  </div>
                </motion.div>

                {/* Main Image Container */}
                <div className="md:w-3/4 order-1 md:order-2 w-full overflow-hidden relative aspect-[4/3] md:aspect-[16/9] bg-accent/20">
                  <motion.div 
                    className="w-full h-full relative origin-center"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
                  >
                    <Image 
                      src={project.heroImage}
                      alt={project.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 75vw"
                      className="object-cover"
                      priority={index === 0}
                    />
                  </motion.div>
                </div>
              </div>

              {/* Title Section below image */}
              <div className="flex items-center justify-between mt-6 md:pl-[calc(25%+3rem)]">
                <h3 className="text-3xl md:text-5xl font-medium tracking-tight transform group-hover:translate-x-2 transition-transform duration-500 ease-out">
                  {project.title}
                </h3>
                <span className="text-sm tracking-widest uppercase border border-border px-4 py-1.5 rounded-full group-hover:bg-white group-hover:text-black transition-colors duration-300">
                  Explore
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
