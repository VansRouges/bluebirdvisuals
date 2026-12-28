import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ProjectCard } from "@/components/project-card";
import { VideoPlayer } from "@/components/video-player";
import { getProjects } from "@/sanity/lib/queries";
export default async function ProjectPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const projects = await getProjects().catch(() => []);
  const project = projects.find(item => item.slug === slug);
  if (!project) notFound();
  const clips = project.clips || [];
  const videos = clips.length ? clips : project.coverVideoUrl ? [{_key:"cover",title:project.title,videoUrl:project.coverVideoUrl,poster:project.coverImage}] : [];
  return <><SiteHeader/><main className="mx-auto max-w-[1344px] px-5 pb-20 md:px-8 md:pb-32">
    <header className="max-w-4xl py-16 md:py-24"><Link className="mb-9 inline-flex items-center gap-2 text-sm text-[#68707d]" href="/works"><ArrowLeft size={18}/>All works</Link><h1 className="text-[clamp(2.7rem,5vw,5rem)] leading-[1.05] font-medium tracking-[-0.075em]">{project.title}</h1>{project.summary && <p className="mt-6 max-w-[48rem] text-xl leading-relaxed text-[#68707d]">{project.summary}</p>}</header>
    <section className="grid gap-6 md:grid-cols-2">{videos.map(clip => <VideoPlayer key={clip._key} clip={clip}/>)}</section>
    <section className="pt-24"><h2 className="mb-10 text-3xl font-medium tracking-[-0.065em]">More works</h2><div className="grid gap-6 md:grid-cols-2">{projects.filter(p=>p.slug!==slug).slice(0,2).map(p=><ProjectCard key={p.slug} project={p}/>)}</div></section>
  </main><SiteFooter/></>;
}
