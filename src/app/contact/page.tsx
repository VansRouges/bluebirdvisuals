import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getFooterSettings, getSiteSettings } from "@/sanity/lib/queries";
export default async function ContactPage() {
  const [settings, footer] = await Promise.all([getSiteSettings().catch(()=>null),getFooterSettings().catch(()=>null)]);
  const email = settings?.contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.contactEmail) ? settings.contactEmail : null;
  const socials = (footer?.socialLinks ?? []).filter(link=>link.enabled!==false && link.url?.startsWith("https://"));
  return <><SiteHeader/><main className="mx-auto w-full max-w-[80rem] px-5 py-20 md:py-28"><h1 className="max-w-3xl text-[clamp(2.1rem,4vw,4.6rem)] leading-[1.12] font-medium tracking-[-0.075em]"><span className="text-[#747982]">Have a visual story to tell?</span> Let&apos;s talk.</h1>
    <section className="mt-12 rounded-[2rem] bg-[#111] p-8 text-white md:p-12"><p className="max-w-[40ch] text-lg">{email||socials.length?"Tell us about your project and the video you have in mind.":"Our contact details are being updated. In the meantime, explore our latest work."}</p>
      <div className="mt-8 flex flex-wrap gap-3">{email && <a className="inline-flex rounded-[18px] bg-white px-6 py-4 text-[#111]" href={`mailto:${email}`}>{email}</a>}{socials.map(link=><a className="inline-flex rounded-[18px] border border-white/50 px-6 py-4 text-white" key={link.url} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>)}{!email&&!socials.length&&<Link className="inline-flex rounded-[18px] bg-white px-6 py-4 text-[#111]" href="/works">Explore our work</Link>}</div>
    </section></main><SiteFooter/></>;
}
