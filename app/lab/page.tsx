"use client";

import { labItems } from "@/data/lab";
import Image from "next/image";
import { motion } from "framer-motion";

export default function LabPage() {
  return (
    <div className="w-full px-6 sm:px-12 py-32 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col gap-16 md:gap-24">
        
        <header className="max-w-3xl">
          <h1 className="text-5xl md:text-8xl font-medium tracking-tighter mb-6">Lab</h1>
          <p className="text-xl md:text-2xl text-muted text-balance tracking-tight">
            An unstructured archive of visual experiments, interactions, shaders, and prototypes that don't belong in case studies.
          </p>
        </header>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {labItems.map((item, index) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] as any }}
              className="break-inside-avoid relative group"
            >
              <div className="relative w-full overflow-hidden bg-accent/20 cursor-crosshair">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={800}
                  height={1000} // Masonry allows auto height via CSS layout
                  className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-[1.2s] ease-out mix-blend-luminosity hover:mix-blend-normal"
                />
                
                {/* Overlay Metadata */}
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <h3 className="text-lg font-medium tracking-tight text-white mb-1">{item.title}</h3>
                  <span className="text-xs tracking-widest uppercase text-white/70">{item.type}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </div>
  );
}
