import Image from "next/image";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FaqSection } from "@/components/faq-section";
import { TestimonialsScroller } from "@/components/testimonials-scroller";
import { getAboutPage, getExperiences, getStacks, getTestimonials, getSiteSettings, studioIntro } from "@/sanity/lib/queries";
export default async function AboutPage() {
  const [about, testimonials, experiences, stacks, settings] = await Promise.all([getAboutPage().catch(()=>null),getTestimonials().catch(()=>[]),getExperiences().catch(()=>[]),getStacks().catch(()=>[]),getSiteSettings().catch(()=>null)]);
  const visuals = [{image:about?.stageImage,video:about?.stageVideoUrl},{image:about?.selfieImage,video:about?.selfieVideoUrl}].filter(m=>m.image?.url||m.video);
  return <><SiteHeader/><main className="px-5 md:px-[5.5vw]">
    <section className="mx-auto max-w-[70rem] py-20 md:py-32"><p className="mb-6 text-[#68707d]">{about?.eyebrow||"About Bluebird Visuals"}</p><h1 className="max-w-[24ch] text-[clamp(2.25rem,3.75vw,4.2rem)] leading-[1.1] font-medium tracking-[-0.075em]">{about?.heading||settings?.studioDescription||studioIntro}</h1>{Boolean(about?.body?.length)&&<div className="mt-8 max-w-[45rem] space-y-5 text-lg text-[#68707d]">{about?.body?.map((p,i)=><p key={i}>{p}</p>)}</div>}</section>
    {visuals.length>0 && <section className="mx-auto grid max-w-[70rem] gap-6 pb-20 md:grid-cols-2">{visuals.map(({image,video},i)=><div key={i} className="relative aspect-[4/3] overflow-hidden rounded-[2rem] bg-[#111]">{video?<video className="size-full object-contain" src={video} controls playsInline preload="none" poster={image?.url}/>:image?.url&&<Image className="object-cover" src={image.url} alt={image.alt||"Bluebird Visuals"} fill sizes="(min-width:768px) 42vw,90vw"/>}</div>)}</section>}
    {testimonials.length>0&&<section className="mx-auto max-w-[70rem] pb-20"><h2 className="mb-8 text-3xl">Client testimonials</h2><TestimonialsScroller testimonials={testimonials}/></section>}
    {experiences.length>0&&<section className="mx-auto max-w-[70rem] pb-20"><h2 className="mb-8 text-3xl">Work experience</h2><div className="space-y-3">{experiences.map(e=><article key={e._id} className="grid gap-2 rounded-2xl bg-[#f6f6f6] p-5 md:grid-cols-3"><strong>{e.role}</strong><span>{e.company}</span><span>{e.period}</span></article>)}</div></section>}
    {stacks.length>0&&<section className="mx-auto max-w-[70rem] pb-20"><h2 className="mb-8 text-3xl">Tools</h2><div className="grid gap-4 md:grid-cols-2">{stacks.map(s=><article key={s._id} className="flex gap-4 rounded-2xl bg-[#f6f6f6] p-5">{s.logo?.url&&<Image src={s.logo.url} alt={s.logo.alt||s.name} width={56} height={56}/>}<div><strong>{s.name}</strong><p>{s.description}</p></div></article>)}</div></section>}
    <div className="-mx-5 md:-mx-[5.5vw]"><FaqSection/></div>
  </main><SiteFooter/></>;
}
