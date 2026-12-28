import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.coverImage?.url ? project.coverImage : project.clips?.find(c => c.poster?.url)?.poster;
  const tags = project.tags?.filter(Boolean) ?? [];
  return <Link className="group block" href={`/works/${project.slug}`}>
    <article className="relative flex aspect-[4/3] items-end overflow-hidden rounded-[2.5rem] bg-[#171717] p-6 text-white md:rounded-[3.5rem] md:p-9">
      {cover?.url && <Image className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" src={cover.url} alt={cover.alt || `${project.title} portfolio video frame`} fill sizes="(min-width: 768px) 44vw, 90vw" />}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/15 to-black/5" />
      <span className="absolute right-6 top-6 grid size-12 place-items-center rounded-full bg-white/85 text-black"><ArrowUpRight size={24}/></span>
      <div className="relative z-10">
        <h2 className="mb-4 text-[clamp(1.8rem,2.25vw,2.5rem)] leading-none font-medium tracking-[-0.07em]">{project.title}</h2>
        <div className="flex flex-wrap gap-2">{tags.slice(0,2).map(tag => <span className="rounded-2xl border border-white/80 px-3 py-2 text-sm" key={tag}>{tag}</span>)}{Boolean(project.clips?.length) && <span className="flex items-center gap-2 rounded-2xl border border-white/80 px-3 py-2 text-sm"><Play size={15} />{project.clips?.length} videos</span>}</div>
      </div>
    </article>
  </Link>;
}
