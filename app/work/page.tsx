import { projects } from "@/data/projects";
import Image from "next/image";
import Link from "next/link";

export default function WorkPage() {
  return (
    <div className="w-full px-6 sm:px-12 py-32 min-h-screen">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <header className="mb-12 border-b border-border/50 pb-12">
          <h1 className="text-5xl md:text-8xl font-medium tracking-tighter mb-6">Archive</h1>
          <p className="text-xl md:text-2xl text-muted max-w-2xl text-balance">
            A selection of selected digital experiences, platform designs, and visual identities from 2023 to present.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-16 lg:gap-x-12 lg:gap-y-24">
          {projects.map((project, index) => (
            <Link 
              key={project.slug} 
              href={`/work/${project.slug}`}
              className="group block"
            >
              <div className="relative aspect-[4/5] bg-accent/20 mb-6 overflow-hidden">
                <Image 
                  src={project.heroImage}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transform group-hover:scale-105 transition-transform duration-[1.2s] ease-[0.16,1,0.3,1]"
                  priority={index < 2}
                />
              </div>

              <div className="flex justify-between items-start gap-4">
                <div>
                  <h2 className="text-2xl font-medium mb-1 tracking-tight">{project.title}</h2>
                  <p className="text-sm text-muted">{project.services.join(", ")}</p>
                </div>
                <div className="text-sm font-mono text-muted">{project.year}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
