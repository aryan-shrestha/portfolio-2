import { projects } from "@/data/projects";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export function generateStaticParams() {
  return projects.map((post) => ({
    slug: post.slug,
  }));
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const project = projects.find((p) => p.slug === resolvedParams.slug);

  if (!project) return notFound();

  return (
    <article className="w-full min-h-screen">
      
      {/* Top Utility Nav for Case Study */}
      <div className="w-full px-6 sm:px-12 py-8 flex items-center justify-between border-b border-border/50 sticky top-0 z-30 bg-background/80 backdrop-blur-md">
        <Link href="/work" className="flex items-center gap-2 text-sm uppercase tracking-widest text-muted hover:text-white transition-colors">
          <ArrowLeft size={14} /> Back to Work
        </Link>
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-sm uppercase tracking-widest hover:text-white transition-colors group">
            Live Site
            <ArrowUpRight size={14} className="opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          </a>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-12 pt-16 pb-32">
        {/* Title Area */}
        <header className="mb-24 flex flex-col md:flex-row gap-12 md:gap-24 items-start">
          <div className="md:w-1/2">
            <h1 className="text-5xl sm:text-7xl font-medium tracking-tighter text-balance mb-8">
              {project.title}
            </h1>
            <p className="text-xl text-muted leading-relaxed">
              {project.summary}
            </p>
          </div>
          <div className="md:w-1/2 flex flex-col sm:flex-row gap-12 pt-2 md:pl-12 border-t md:border-t-0 md:border-l border-border/50">
            <div>
              <span className="block text-xs uppercase tracking-widest text-muted mb-4">Services</span>
              <ul className="text-sm font-medium space-y-2">
                {project.services.map(s => <li key={s}>{s}</li>)}
              </ul>
            </div>
            <div>
              <span className="block text-xs uppercase tracking-widest text-muted mb-4">Meta</span>
              <ul className="text-sm space-y-2">
                <li><span className="text-muted mr-2">Year:</span> {project.year}</li>
                <li><span className="text-muted mr-2">Tags:</span> {project.tags.join(", ")}</li>
              </ul>
            </div>
          </div>
        </header>

        {/* Media Gallery */}
        <div className="flex flex-col gap-8 md:gap-32">
          
          {/* Main Hero Media */}
          <div className="relative w-full aspect-[4/3] md:aspect-[21/9] overflow-hidden bg-accent/20">
            <Image 
              src={project.heroImage}
              alt={`${project.title} hero asset`}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Additional Gallery Rows Alternating */}
          {project.gallery && project.gallery.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-32 w-full">
              {project.gallery.map((img, i) => (
                <div key={i} className={`relative aspect-[3/4] md:aspect-square overflow-hidden bg-accent/20 ${i % 2 !== 0 ? 'md:mt-48' : ''}`}>
                  <Image 
                    src={img}
                    alt={`${project.title} detail ${i+1}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover hover:scale-105 transition-transform duration-[2s] ease-out"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* Next Project Footer Hint */}
      <div className="w-full border-t border-border/50 px-6 sm:px-12 py-32 flex justify-center text-center hover:bg-white/5 transition-colors cursor-pointer">
        <Link href="/work" className="group">
          <span className="block text-xs uppercase tracking-widest text-muted mb-4">Next Project</span>
          <h2 className="text-4xl md:text-6xl tracking-tighter font-medium group-hover:-translate-y-2 transition-transform duration-500 ease">
            Back to Archive
          </h2>
        </Link>
      </div>

    </article>
  );
}
