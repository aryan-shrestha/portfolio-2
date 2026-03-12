"use client";

import { useRef } from "react";
import { services } from "@/data/services";
import { motion, useInView } from "framer-motion";

export function ServicesSection() {
  const container = useRef<HTMLDivElement>(null);
  const isInView = useInView(container, { once: true, margin: "-10%" });

  return (
    <section className="w-full px-6 sm:px-12 py-24 border-t border-border/50">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 md:gap-24">
        
        {/* Header */}
        <div className="md:w-1/3 shrink-0">
          <h2 className="text-3xl font-medium tracking-tight sticky top-32">
            Capabilities
          </h2>
        </div>

        {/* Services List */}
        <div 
          ref={container}
          className="md:w-2/3 flex flex-col gap-16"
        >
          {services.map((service, i) => (
            <motion.div 
              key={service.number}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as any }}
              className="group"
            >
              <div className="flex items-start gap-6 border-b border-border/50 pb-8">
                <span className="text-muted text-sm font-mono mt-1 shrink-0">{service.number}</span>
                <div className="flex-grow">
                  <h3 className="text-3xl md:text-4xl tracking-tight font-medium mb-6 transition-colors group-hover:text-white">
                    {service.title}
                  </h3>
                  <p className="text-muted text-lg mb-8 max-w-lg leading-relaxed">
                    {service.description}
                  </p>
                  
                  <ul className="flex flex-wrap gap-x-2 gap-y-2">
                    {service.capabilities.map((cap) => (
                      <li key={cap} className="text-sm border border-border px-3 py-1 rounded-full text-foreground/80">
                        {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
