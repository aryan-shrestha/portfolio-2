"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { siteMetadata } from "@/data/site";
import { cn } from "@/lib/utils";

const links = [
  { name: "Index", href: "/" },
  { name: "Work", href: "/work" },
  { name: "Lab", href: "/lab" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <nav className="relative z-40 w-full py-6 px-6 sm:px-12 flex justify-between items-center mix-blend-difference">
      <Link href="/" className="text-sm font-medium tracking-tight hover:opacity-70 transition-opacity">
        {siteMetadata.title}
      </Link>

      <ul className="flex items-center gap-1 md:gap-2">
        {links.map((link) => {
          const isActive = pathname === link.href || (link.href !== "/" && pathname.startsWith(link.href));
          
          return (
            <li key={link.name}>
              <Link 
                href={link.href}
                className={cn(
                  "relative px-4 py-1.5 text-sm transition-colors",
                  isActive ? "text-background" : "text-foreground hover:text-foreground/70"
                )}
              >
                {isActive && (
                  <motion.div
                    layoutId="nav_indicator"
                    className="absolute inset-0 bg-foreground rounded-full -z-10"
                    transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}
                  />
                )}
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
