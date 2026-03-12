"use client";

import { motion } from "framer-motion";
import { stack } from "@/data/stack"; 


export function StackSection() {
  return (
    <section className="w-full px-6 sm:px-12 py-24 pb-48 bg-background">
      <div className="max-w-7xl mx-auto flex flex-col items-start">
        
        <h2 className="text-6xl font-medium tracking-tight mb-8 capitalize">
          tech stack
        </h2>

        <div className="w-full border-t border-l border-border flex flex-col">
          {/* Row 1 - 3 items */}
          <div className="grid grid-cols-1 md:grid-cols-3 w-full">
            {stack.slice(0, 3).map((item) => (
              <StackItem key={item.name} item={item} heightClass="h-48 md:h-80 md:text-7xl" />
            ))}
          </div>

          {/* Row 2 - 4 items */}
          <div className="grid grid-cols-2 md:grid-cols-4 w-full">
            {stack.slice(3, 7).map((item) => (
              <StackItem key={item.name} item={item} heightClass="h-40 md:h-56 md:text-6xl" />
            ))}
          </div>

          {/* Row 3 - 7 items */}
          <div className="grid grid-cols-3 md:grid-cols-7 w-full">
            {stack.slice(7, 14).map((item) => (
              <StackItem key={item.name} item={item} heightClass="h-32 md:h-48 md:text-4xl" />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function StackItem({ item, heightClass }: { item: any; heightClass: string }) {
  const Icon = item.Icon;
  return (
    <div 
      className={`relative group border-r border-b border-border flex flex-col items-center justify-center p-6 transition-colors duration-300 hover:bg-foreground hover:text-background text-foreground ${heightClass}`}
    >
      {Icon ? (
        <>
          <Icon className={`w-12 h-12 md:w-auto md:h-auto md:text-[inherit] transition-transform duration-300 group-hover:-translate-y-3 md:group-hover:-translate-y-4 group-hover:scale-110`} />
          <span className="absolute bottom-4 md:bottom-6 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 text-[10px] md:text-xs font-bold tracking-widest uppercase text-center">
            {item.name}
          </span>
        </>
      ) : (
        <span className="text-xl md:text-2xl font-bold tracking-tighter transition-transform duration-300 group-hover:scale-110 text-center">
          {item.name}
        </span>
      )}
    </div>
  );
}
