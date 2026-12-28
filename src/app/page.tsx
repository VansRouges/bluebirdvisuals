import Link from "next/link";
import { ArrowRight, Video, Clapperboard, Sparkles } from "lucide-react";
import { FaqSection } from "@/components/faq-section";
import { HeroParallax } from "@/components/hero-parallax";
import { ProjectCard } from "@/components/project-card";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getProjects, getSiteSettings, studioIntro } from "@/sanity/lib/queries";
const services = [
  { title: "Videography", Icon: Video, copy: "Commercial stories, property tours, and event highlights captured through video.", tags: ["Commercial", "Events", "Real estate"] },
  { title: "Creative video editing", Icon: Clapperboard, copy: "Cinematic edits and social media videos that turn footage into visual stories.", tags: ["Cinematic", "Social media"] },
  { title: "Motion graphics", Icon: Sparkles, copy: "Animated typography and graphics that bring ideas and information to life.", tags: ["Animation", "Visual storytelling"] },
];
export default async function Home() {
  const [projects, settings] = await Promise.all([getProjects().catch(() => []), getSiteSettings().catch(() => null)]);
  const featured = projects.filter(p => p.featured);
  const gallery = featured.length ? featured : projects;
  const hero = settings?.heroImage?.url ? settings.heroImage : projects.find(p => p.slug === "real-estate-videos")?.coverImage || gallery[0]?.coverImage;
  return <>
    <SiteHeader />
    <main>
      <HeroParallax image={hero} heading={settings?.heroHeading || "Visual stories that move you."} description={settings?.heroDescription || settings?.studioDescription || studioIntro} />
      <section className="relative bg-white px-5 pt-20 pb-16 md:px-[5.5vw] md:pt-28 md:pb-[7.2rem]">
        <div className="mb-11 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="text-[clamp(2.25rem,3.2vw,3.5rem)] leading-none font-medium tracking-[-0.075em]">Featured works</h2>
          <Link className="flex h-[72px] w-[222px] items-center justify-center gap-4 rounded-[24px] bg-[#f7f7f7] text-[1.35rem] tracking-[-0.055em]" href="/works">All Works <ArrowRight size={25} strokeWidth={1.7}/></Link>
        </div>
        <div className="grid gap-8 md:grid-cols-2">{gallery.map(project => <ProjectCard key={project.slug} project={project}/>)}</div>
        {!gallery.length && <p className="text-[#68707d]">Our portfolio is being updated.</p>}
      </section>
      <section className="bg-white px-5 py-20 md:px-[14.5vw] md:py-32">
        <div className="grid gap-10 md:grid-cols-[0.43fr_1fr] md:gap-14"><p className="text-[1.1rem] text-[#68707d]">Services</p><h2 className="max-w-[23ch] text-[clamp(2.25rem,3.45vw,4.05rem)] leading-[1.16] font-medium tracking-[-0.075em]">{studioIntro}</h2></div>
        <div className="mt-14 grid gap-5 lg:grid-cols-3">{services.map(({title,Icon,copy,tags}, i) => <article key={title} className={`flex min-h-[19rem] flex-col rounded-[2.4rem] p-6 ${i===1?"bg-[#111] text-white":"bg-[#f6f6f6] text-[#111]"}`}><span className="mb-8 grid size-12 place-items-center rounded-xl bg-white text-[#111]"><Icon size={25}/></span><h3 className="text-2xl font-medium tracking-[-0.06em]">{title}</h3><p className={`mt-3 text-sm leading-relaxed ${i===1?"text-[#ddd]":"text-[#68707d]"}`}>{copy}</p><div className="mt-auto flex flex-wrap gap-2 pt-6">{tags.map(tag => <span className="rounded-full border border-current/30 px-3 py-2 text-xs" key={tag}>{tag}</span>)}</div></article>)}</div>
      </section>
      <FaqSection />
    </main>
    <SiteFooter />
  </>;
}
