"use client";

import { siteMetadata } from "@/data/site";
import { MapPin, Globe, Clock, ArrowUpRight } from "lucide-react";

export function TopMetaBar() {
  return (
    <div className="w-full bg-transparent border-b border-border/50 py-2 px-6 text-xs text-muted z-50 relative flex flex-col sm:flex-row justify-between items-center gap-2">
      <div className="flex items-center gap-4">
        <span className="flex items-center gap-1.5">
          <MapPin size={12} />
          {siteMetadata.location}
        </span>
        <span className="hidden sm:inline-block w-1 h-1 rounded-full bg-border"></span>
        <span className="flex items-center gap-1.5">
          <Clock size={12} />
          {siteMetadata.availability}
        </span>
      </div>
      
      <div className="flex items-center gap-4">
        <span className="hidden sm:flex items-center gap-1.5">
          <Globe size={12} />
          {siteMetadata.role || "Design Engineer"}
        </span>
        <a 
          href={`mailto:${siteMetadata.email}`}
          className="flex items-center gap-1 text-foreground hover:text-white transition-colors group"
        >
          {siteMetadata.email}
          <ArrowUpRight size={12} className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
        </a>
      </div>
    </div>
  );
}
