import Link from "next/link";
import { ArrowUpRight, Camera, Mail, Link2, type LucideIcon } from "lucide-react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { getFooterSettings, getSiteSettings } from "@/sanity/lib/queries";

type ContactCardProps = {
  href: string;
  label: string;
  heading: string;
  detail: string;
  icon: LucideIcon;
  dark?: boolean;
  external?: boolean;
};

function ContactCard({ href, label, heading, detail, icon: Icon, dark = false, external = false }: ContactCardProps) {
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      aria-label={`${heading}: ${detail}`}
      className={`group flex min-h-[16rem] flex-col justify-between rounded-[2rem] border p-6 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#111] sm:min-h-[19rem] sm:p-8 ${dark ? "border-[#111] bg-[#111] text-white hover:bg-[#262626]" : "border-[#dedede] bg-[#f6f6f6] text-[#111] hover:bg-[#ededed]"}`}
    >
      <div className="flex items-center justify-between gap-5">
        <span className="flex items-center gap-3">
          <span className={`grid size-12 shrink-0 place-items-center rounded-full border ${dark ? "border-white/30" : "border-[#d0d0d0]"}`}>
            <Icon aria-hidden="true" size={22} strokeWidth={1.7} />
          </span>
          <span className={`text-sm font-medium tracking-[-0.015em] ${dark ? "text-[#d4d4d4]" : "text-[#626262]"}`}>{label}</span>
        </span>
        <ArrowUpRight aria-hidden="true" className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 motion-reduce:transition-none" strokeWidth={1.7} size={30} />
      </div>
      <div className="mt-12 min-w-0">
        <h2 className="text-[clamp(1.65rem,2.6vw,2.6rem)] leading-[1.15] font-medium tracking-[-0.06em]">{heading}</h2>
        <p className={`mt-3 break-all text-sm leading-relaxed sm:text-base ${dark ? "text-[#ddd]" : "text-[#646464]"}`}>{detail}</p>
      </div>
    </a>
  );
}

function isInstagram(url: string) {
  try {
    return ["instagram.com", "www.instagram.com"].includes(new URL(url).hostname.toLowerCase());
  } catch {
    return false;
  }
}

function instagramHandle(url: string, fallback: string) {
  try {
    const username = new URL(url).pathname.split("/").filter(Boolean)[0];
    return username ? `@${username}` : fallback;
  } catch {
    return fallback;
  }
}

export default async function ContactPage() {
  const [settings, footer] = await Promise.all([getSiteSettings().catch(() => null), getFooterSettings().catch(() => null)]);
  const email = settings?.contactEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(settings.contactEmail) ? settings.contactEmail : null;
  const socials = (footer?.socialLinks ?? []).filter(link => link.enabled !== false && link.url?.startsWith("https://"));

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-[80rem] px-5 py-16 sm:py-20 md:px-8 md:py-28">
        <section aria-labelledby="contact-heading">
          <div className="max-w-4xl">
            <p className="mb-5 text-sm font-medium tracking-[0.12em] uppercase text-[#626262]">Get in touch</p>
            <h1 id="contact-heading" className="text-[clamp(2.5rem,4.6vw,4.8rem)] leading-[1.08] font-medium tracking-[-0.075em]">
              <span className="block text-[#747982]">Have a visual story to tell?</span>{" "}<span className="block">Let&apos;s talk.</span>
            </h1>
            <p className="mt-6 max-w-[36rem] text-base leading-relaxed text-[#68707d] sm:text-lg">
              {email || socials.length ? "Tell me about your project and the video you have in mind." : "Our contact details are being updated. In the meantime, explore our latest work."}
            </p>
          </div>

          <div className="mt-12 grid gap-4 sm:gap-6 md:grid-cols-2" aria-label="Contact options">
            {email && <ContactCard href={`mailto:${email}`} label="Email" heading="Start a project" detail={email} icon={Mail} dark />}
            {socials.map(link => {
              const instagram = isInstagram(link.url);
              return <ContactCard key={link.url} href={link.url} label={instagram ? "Instagram" : "Social"} heading={instagram ? "Find me on Instagram" : link.label} detail={instagram ? instagramHandle(link.url, link.label) : link.url} icon={instagram ? Camera : Link2} external />;
            })}
            {!email && !socials.length && <Link className="inline-flex w-fit rounded-[18px] bg-[#111] px-6 py-4 text-white focus-visible:outline-2 focus-visible:outline-offset-4" href="/works">Explore our work</Link>}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
