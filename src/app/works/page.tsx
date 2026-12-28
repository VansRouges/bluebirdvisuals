import { ProjectCard } from "@/components/project-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProjects } from "@/sanity/lib/queries";
export default async function WorksPage() {
  const projects = await getProjects().catch(() => []);
  return <><SiteHeader/><main className="mx-auto max-w-[1344px] px-5 pb-20 md:px-8 md:pb-36"><header className="max-w-4xl py-24 md:pt-28 md:pb-20"><h1 className="text-[clamp(2.6rem,3.45vw,4rem)] leading-[1.08] font-medium tracking-[-0.075em]"><span className="text-[#74777e]">From concept to cut.</span><br/>Our video portfolio</h1></header><section className="grid gap-6 md:grid-cols-2 md:gap-4">{projects.map(project => <ProjectCard key={project.slug} project={project}/>)}</section>{!projects.length && <p className="text-[#68707d]">Our portfolio is being updated.</p>}</main><SiteFooter/></>;
}
